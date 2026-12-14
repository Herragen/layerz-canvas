import { readFileSync } from 'node:fs';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import example from '../../docs/examples/welcome-delay.workflow.json';
import { workflowLimits } from '../../src/server/ai/workflow/graph';

const workflowJson = readFileSync(
  new URL('../../docs/examples/welcome-delay.workflow.json', import.meta.url),
  'utf8',
);

describe('local workflow MCP server', () => {
  const client = new Client({ name: 'visual-dxp-smoke-test', version: '1.0.0' });
  const transport = new StdioClientTransport({
    command: 'pnpm',
    args: ['--silent', '--dir', process.cwd(), 'run', 'mcp'],
    stderr: 'pipe',
  });
  let stderr = '';

  beforeAll(async () => {
    transport.stderr?.on('data', (chunk) => {
      stderr += chunk.toString();
    });
    await client.connect(transport);
  }, 15000);

  afterAll(async () => {
    await client.close();
    expect(stderr).toBe('');
  });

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
