# Author workflows with the Visual DXP MCP server

The Visual DXP MCP server exposes the node catalog, snapshot inspection, and workflow validation over Streamable HTTP. It reads snapshots supplied in tool calls and requires no model-provider API key.

## Start locally

From a Visual DXP checkout with Node.js 22.12 or later and pnpm 10, run:

```bash
pnpm install --frozen-lockfile
pnpm run mcp
```

Keep the process running. The local endpoint is `http://127.0.0.1:3001/mcp`. Use `MCP_PORT` to change the port.

## Deploy over HTTPS

Install runtime dependencies on a Node host and forward `https://mcp.example.com/mcp` to the server through your HTTPS proxy. Replace the example hostname with your deployed hostname.

```bash
pnpm install --prod --frozen-lockfile
MCP_HOST=0.0.0.0 MCP_PORT=3001 MCP_ALLOWED_HOSTS=mcp.example.com pnpm run mcp
```

Use `MCP_HOST=0.0.0.0` when the proxy needs to reach a container or another network interface. A same-host proxy can use the default loopback bind. Preserve the `/mcp` path and MCP headers. `MCP_ALLOWED_HOSTS` accepts the comma-separated Host header values forwarded by your proxy, including the port when present. Requests with an `Origin` header are accepted only from exact origins listed in `MCP_ALLOWED_ORIGINS`.

The standalone listener has no built-in authentication. For private access, put a compatible OAuth gateway in front of the endpoint and keep the listener private. Snapshots sent to a deployed endpoint are processed on that host. Configure proxy logging to exclude request bodies. The endpoint uses stateless POST requests with JSON responses and rejects HTTP bodies above 13 MiB.

## Connect from Codex

Register the local or deployed URL and start a new Codex session:

```bash
codex mcp add visual-dxp --url http://127.0.0.1:3001/mcp
codex mcp list
```

Use `https://mcp.example.com/mcp` in the first command for a deployment. If your endpoint uses OAuth, run `codex mcp login visual-dxp`. In the Codex terminal UI, run `/mcp` to see the active tools. [Codex MCP setup](https://developers.openai.com/codex/mcp)

## Connect from ChatGPT

In ChatGPT on the web, open **Plugins → + → Add custom MCP server**. Enter the deployed HTTPS URL, select the server's authentication mode, and create and install the plugin. ChatGPT needs an endpoint it can reach, and your workspace must allow custom MCP servers. [ChatGPT custom MCP setup](https://developers.openai.com/api/docs/guides/custom-mcp-server)

## Tools

| Tool | Arguments and result |
| --- | --- |
| `read_node_catalog` | Takes an empty object and returns the version, limits, available node kinds, example defaults, configuration modes and fields, and named outputs. |
| `read_workflow` | Takes `workflowJson`, a string containing the complete workflow JSON. Optionally pass `selectedNodeIds` to receive just those nodes and the edges between them. The result preserves their original IDs and reports any IDs it could not find. |
| `validate_workflow` | Takes `workflowJson` and returns `readyForManualImport` and an `issues` array. Issues report input, structure, or configuration problems and include a node ID where available. |

Tool results appear in `structuredContent` and as JSON in a text content block. Snapshots are limited to 1 MiB of UTF-8 JSON, 500 nodes, and 1,000 edges. Selected IDs have a separate 1 MiB UTF-8 limit. Validation checks the import format, workflow rules, and website target syntax. Check selectors, website behavior, and any external services in the editor's Preview after import.

## Example handoff

Ask your assistant to create a workflow for `https://example.com/` that waits one second after page load. For a revision, attach the workflow JSON you want it to revise.

1. The assistant calls `read_node_catalog` with `{}` to look up Trigger and Delay. If you attached a workflow, it calls `read_workflow` with that JSON and uses the returned IDs and settings as a starting point.
2. The assistant generates [`welcome-delay.workflow.json`](examples/welcome-delay.workflow.json) and calls `validate_workflow` with the file contents as the `workflowJson` string. It resolves any reported issues and validates the final JSON.
3. The assistant returns the complete JSON to you as a file or a code block with this instruction: “Save the JSON as `welcome-delay.workflow.json`. In the Visual DXP canvas, click **Import**, then choose the JSON file to import it manually.”

Run `pnpm exec vitest run tests/server/workflow-mcp.test.ts` to exercise the HTTP endpoint with a real MCP client.
