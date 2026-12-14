# Author workflows with a local MCP client

The Visual DXP MCP server gives your AI assistant the node catalog and checks workflow JSON before you import it. It runs over stdio and works without a model-provider API key. It reads workflow snapshots supplied in tool calls and has no access to the editor's browser storage or saved workflows.

## Start the server

Install dependencies in a Visual DXP checkout with Node.js 22.12 or later and pnpm 10. Run the server in your MCP client, which launches the command and communicates over stdin and stdout.

```bash
pnpm install --frozen-lockfile
pnpm --silent run mcp
```

For clients that accept an `mcpServers` JSON configuration, replace the checkout path below. Use the absolute path to `pnpm` as the command if the client has a different PATH from your shell.

```json
{
  "mcpServers": {
    "visual-dxp": {
      "command": "pnpm",
      "args": ["--silent", "--dir", "/absolute/path/to/visual-dxp", "run", "mcp"]
    }
  }
}
```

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

Run `pnpm exec vitest run tests/server/workflow-mcp.test.ts` to check the local command with a real MCP client.
