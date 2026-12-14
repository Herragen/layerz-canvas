import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { request } from 'node:http';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import example from '../../docs/examples/welcome-delay.workflow.json';
import { workflowLimits } from '../../src/server/ai/workflow/graph';
import { createWorkflowHttpServer, maxRequestBytes } from '../../src/server/mcp/http';

const workflowJson = readFileSync(
  new URL('../../docs/examples/welcome-delay.workflow.json', import.meta.url),
  'utf8',
);

describe('local workflow MCP server', () => {
  const client = new Client({ name: 'visual-dxp-smoke-test', version: '1.0.0' });
  const server = createWorkflowHttpServer({
    allowedHosts: ['mcp.example.com'],
    allowedOrigins: ['https://example.com'],
  });
  let endpoint: URL;

  beforeAll(async () => {
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    const address = server.address();
    if (!address || typeof address === 'string') throw new Error('Expected a TCP address.');
    endpoint = new URL(`http://127.0.0.1:${address.port}/mcp`);
    await client.connect(new StreamableHTTPClientTransport(endpoint));
  });

  afterAll(async () => {
    await client.close();
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  function postRaw(headers: Record<string, string>, body?: string) {
    return new Promise<{ status?: number; sessionId?: string | string[] }>((resolve, reject) => {
      const outgoing = request(endpoint, { method: 'POST', headers }, (response) => {
        response.resume();
        response.once('end', () =>
          resolve({ status: response.statusCode, sessionId: response.headers['mcp-session-id'] }),
        );
      });
      outgoing.once('error', reject);
      outgoing.end(body);
    });
  }

  function validate(json: string) {
    return client.callTool({ name: 'validate_workflow', arguments: { workflowJson: json } });
  }

  it('initializes and discovers exactly the three read-only tools', async () => {
    expect(client.getServerVersion()?.name).toBe('visual-dxp-workflows');
    const { tools } = await client.listTools();
    expect(tools.map(({ name }) => name).sort()).toEqual([
      'read_node_catalog',
      'read_workflow',
      'validate_workflow',
    ]);
    expect(tools.every((tool) => tool.annotations?.readOnlyHint && tool.outputSchema)).toBe(true);
  });

  it('exposes only the MCP route and rejects untrusted HTTP origins and hosts', async () => {
    expect((await fetch(new URL('/other', endpoint))).status).toBe(404);
    const get = await fetch(endpoint, { headers: { Accept: 'text/event-stream' } });
    expect(get.status).toBe(405);
    expect(get.headers.get('allow')).toBe('POST');

    const headers = {
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json',
    };
    const body = JSON.stringify({ jsonrpc: '2.0', method: 'tools/list', id: 1 });
    for (const [header, value] of [
      ['Origin', 'https://untrusted.example'],
      ['Host', 'untrusted.example'],
    ]) {
      expect((await postRaw({ ...headers, [header]: value }, body)).status).toBe(403);
    }
    const proxied = await postRaw(
      { ...headers, Host: 'mcp.example.com', Origin: 'https://example.com' },
      body,
    );
    expect(proxied).toEqual({
      status: 200,
      sessionId: undefined,
    });
  });

  it('accepts mixed-case JSON content types with parameters', async () => {
    const result = await fetch(endpoint, {
      method: 'POST',
      headers: {
        Accept: 'application/json, text/event-stream',
        'Content-Type': 'Application/JSON; charset=utf-8',
      },
      body: JSON.stringify({ jsonrpc: '2.0', method: 'tools/list', id: 1 }),
    });
    expect(result.status).toBe(200);
    expect(await result.json()).toMatchObject({
      result: {
        tools: expect.arrayContaining([expect.objectContaining({ name: 'read_workflow' })]),
      },
    });
  });

  it('rejects malformed JSON and oversized HTTP request bodies', async () => {
    const headers = {
      Accept: 'application/json, text/event-stream',
      'Content-Type': 'application/json',
    };
    const send = (body: string) => fetch(endpoint, { method: 'POST', headers, body });
    const malformed = await send('{');
    expect(malformed.status).toBe(400);
    expect(await malformed.json()).toMatchObject({ error: { code: -32700 } });
    expect(
      (await postRaw({ ...headers, 'Content-Length': String(maxRequestBytes + 1) })).status,
    ).toBe(413);
    expect(
      (
        await postRaw(
          { ...headers, 'Transfer-Encoding': 'chunked' },
          ' '.repeat(maxRequestBytes + 1),
        )
      ).status,
    ).toBe(413);
  });

  it('reads catalog defaults, field modes, and graph outputs', async () => {
    const result = await client.callTool({ name: 'read_node_catalog', arguments: {} });
    expect(result.structuredContent).toMatchObject({
      workflowVersion: 1,
      limits: workflowLimits,
      nodes: expect.arrayContaining([
        expect.objectContaining({
          kind: 'trigger',
          defaults: expect.objectContaining({ event: 'page-load' }),
          configCapabilities: expect.objectContaining({ modes: { event: 'page-load' } }),
        }),
        expect.objectContaining({ kind: 'fork', outputHandles: ['true', 'false'] }),
        expect.objectContaining({
          kind: 'tour',
          additionalEditorFields: expect.arrayContaining(['tourSteps']),
        }),
        expect.objectContaining({ kind: 'frame' }),
      ]),
    });
  });

  it.each([
    { name: 'read_node_catalog', arguments: {} },
    { name: 'read_workflow', arguments: { workflowJson } },
    { name: 'validate_workflow', arguments: { workflowJson: '{}' } },
  ])('includes the full $name result for text-only clients', async (request) => {
    const result = await client.callTool(request);
    expect(result.structuredContent).toBeDefined();
    expect(result.content).toContainEqual({
      type: 'text',
      text: JSON.stringify(result.structuredContent),
    });
  });

  it('inspects only the supplied snapshot and follows each call’s selection', async () => {
    const read = (selectedNodeIds?: string[]) =>
      client.callTool({ name: 'read_workflow', arguments: { workflowJson, selectedNodeIds } });

    expect((await read(['wait', 'absent'])).structuredContent).toMatchObject({
      workflow: { nodes: [example.nodes[1]], edges: [] },
      missingNodeIds: ['absent'],
    });
    expect((await read()).structuredContent).toMatchObject({
      workflow: example,
      missingNodeIds: [],
    });
    const missingInput = await client.callTool({ name: 'read_workflow', arguments: {} });
    expect(missingInput.isError).toBe(true);
  });

  it('selects node IDs longer than the AI editing ID limit', async () => {
    const trigger = { ...example.nodes[0], id: 'trigger-'.repeat(30) };
    const snapshot = {
      ...example,
      nodes: [trigger, example.nodes[1]],
      edges: [{ ...example.edges[0], source: trigger.id }],
    };
    const result = await client.callTool({
      name: 'read_workflow',
      arguments: { workflowJson: JSON.stringify(snapshot), selectedNodeIds: [trigger.id] },
    });
    expect(result.structuredContent).toEqual({
      workflow: { ...snapshot, nodes: [trigger], edges: [] },
      missingNodeIds: [],
    });
  });

  it('accepts the documented workflow and reports malformed JSON, structure, and configuration', async () => {
    expect((await validate(workflowJson)).structuredContent).toEqual({
      readyForManualImport: true,
      issues: [],
    });
    for (const [value, category] of [
      ['{"privateContent":', 'input'],
      ['{}', 'structure'],
    ]) {
      const result = await validate(value);
      expect(result.structuredContent).toMatchObject({
        readyForManualImport: false,
        issues: [{ category, message: expect.any(String) }],
      });
      expect(JSON.stringify(result)).not.toContain('privateContent');
    }

    const invalid = JSON.stringify({
      ...example,
      nodes: example.nodes.map((node) =>
        node.id === 'wait' ? { ...node, data: { ...node.data, config: { duration: -1 } } } : node,
      ),
      edges: [...example.edges, { ...example.edges[0], id: 'duplicate-connection' }],
    });
    expect((await validate(invalid)).structuredContent).toMatchObject({
      readyForManualImport: false,
      issues: expect.arrayContaining([
        expect.objectContaining({
          category: 'structure',
          message: expect.stringMatching(/duplicate/i),
        }),
        expect.objectContaining({ category: 'configuration', nodeId: 'wait' }),
      ]),
    });
  });

  it.each(['https://invalid host/', 'ftp://example.com/', 'https://user:pass@example.com/'])(
    'rejects an unusable website target (%s)',
    async (websiteUrl) => {
      const result = await validate(JSON.stringify({ ...example, websiteUrl }));
      expect(result.structuredContent).toMatchObject({
        readyForManualImport: false,
        issues: [{ category: 'configuration', message: expect.stringMatching(/website URL/i) }],
      });
    },
  );

  it.each(['/shop/offers', '../shop/offers', ''])(
    'accepts an editor-relative or unset website target (%j)',
    async (websiteUrl) => {
      const result = await validate(JSON.stringify({ ...example, websiteUrl }));
      expect(result.structuredContent).toEqual({ readyForManualImport: true, issues: [] });
    },
  );

  it('rejects UTF-8 payloads and graphs above the existing limits', async () => {
    const oversized = [
      ['é'.repeat(workflowLimits.payloadBytes / 2 + 1), /UTF-8 bytes/],
      [
        JSON.stringify({ nodes: Array(workflowLimits.nodes + 1).fill(null), edges: [] }),
        /500 steps/,
      ],
      [
        JSON.stringify({ nodes: [], edges: Array(workflowLimits.edges + 1).fill(null) }),
        /1,000 connections|1000 connections/,
      ],
    ] as const;
    for (const [workflowJson, message] of oversized) {
      expect((await validate(workflowJson)).structuredContent).toMatchObject({
        readyForManualImport: false,
        issues: [{ category: 'input', message: expect.stringMatching(message) }],
      });
      const read = await client.callTool({ name: 'read_workflow', arguments: { workflowJson } });
      expect(read.isError).toBe(true);
    }
    const read = await client.callTool({
      name: 'read_workflow',
      arguments: {
        workflowJson,
        selectedNodeIds: ['é'.repeat(workflowLimits.payloadBytes / 2 + 1)],
      },
    });
    expect(read).toMatchObject({
      isError: true,
      content: [{ type: 'text', text: expect.stringMatching(/selected node IDs.*UTF-8 bytes/i) }],
    });
  });
});
