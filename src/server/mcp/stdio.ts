import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { createWorkflowServer } from './server';

try {
  await createWorkflowServer().connect(new StdioServerTransport());
} catch {
  console.error('Visual DXP MCP server could not start.');
  process.exitCode = 1;
}
