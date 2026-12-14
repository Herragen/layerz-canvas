import { createWorkflowHttpServer } from './http';

const host = process.env.MCP_HOST ?? '127.0.0.1';
const port = Number(process.env.MCP_PORT ?? '3001');

function readList(value = '') {
  return value
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

if (!Number.isInteger(port) || port < 1 || port > 65535) {
  console.error('MCP_PORT must be an integer from 1 to 65535.');
  process.exitCode = 1;
} else {
  const server = createWorkflowHttpServer({
    allowedHosts: readList(process.env.MCP_ALLOWED_HOSTS),
    allowedOrigins: readList(process.env.MCP_ALLOWED_ORIGINS),
  });
  server.on('error', () => {
    console.error('Visual DXP MCP server could not listen on the configured host and port.');
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    const urlHost = host.includes(':') ? `[${host}]` : host;
    console.log(`Visual DXP MCP listening at http://${urlHost}:${port}/mcp`);
  });
}
