import { createServer } from 'node:http';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { workflowLimits } from '../ai/workflow/graph';
import { createWorkflowServer } from './server';

// Each 1 MiB tool input can expand up to sixfold when encoded in the JSON-RPC envelope.
export const maxRequestBytes = 13 * workflowLimits.payloadBytes;

export function createWorkflowHttpServer({
  allowedHosts = [],
  allowedOrigins = [],
}: {
  allowedHosts?: string[];
  allowedOrigins?: string[];
} = {}) {
  const server = createServer(async (request, response) => {
    const fail = (status: number, message: string, code = -32000) => {
      response.writeHead(status, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ jsonrpc: '2.0', id: null, error: { code, message } }));
    };

    const address = server.address();
    const port = address && typeof address === 'object' ? address.port : undefined;
    const { host, origin } = request.headers;
    const loopbackHosts = [`127.0.0.1:${port}`, `localhost:${port}`, `[::1]:${port}`];
    if (!host || (!loopbackHosts.includes(host) && !allowedHosts.includes(host))) {
      fail(403, 'Host is not allowed.');
      return;
    }
    if (origin && !allowedOrigins.includes(origin)) {
      fail(403, 'Origin is not allowed.');
      return;
    }
    if (request.url?.split('?', 1)[0] !== '/mcp') {
      fail(404, 'MCP endpoint is /mcp.');
      return;
    }
    if (request.method !== 'POST') {
      response.setHeader('Allow', 'POST');
      fail(405, 'Only POST is supported on this stateless endpoint.');
      return;
    }
    const mediaType = request.headers['content-type']?.split(';', 1)[0].trim().toLowerCase();
    if (mediaType !== 'application/json') {
      fail(415, 'Content-Type must be application/json.');
      return;
    }

    const tooLarge = () => {
      response.setHeader('Connection', 'close');
      fail(413, 'MCP request body is too large.');
    };
    if (Number(request.headers['content-length']) > maxRequestBytes) {
      tooLarge();
      return;
    }

    let body: unknown;
    try {
      const chunks: Buffer[] = [];
      let size = 0;
      for await (const chunk of request.iterator({ destroyOnReturn: false })) {
        size += chunk.length;
        if (size > maxRequestBytes) {
          tooLarge();
          return;
        }
        chunks.push(chunk);
      }
      body = JSON.parse(Buffer.concat(chunks, size).toString('utf8'));
    } catch {
      if (!response.destroyed) fail(400, 'Invalid JSON request body.', -32700);
      return;
    }

    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    });
    const mcp = createWorkflowServer();
    response.once('close', () => void mcp.close());
    try {
      await mcp.connect(transport);
      await transport.handleRequest(request, response, body);
    } catch {
      if (!response.headersSent) fail(500, 'MCP request failed.', -32603);
      else response.destroy();
    }
  });

  return server;
}
