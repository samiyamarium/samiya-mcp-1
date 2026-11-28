import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

const server = new McpServer({
  name: "mcp-engineer-marium",
  version: "0.1.0",
});

server.tool(
  "greet",
  "Returns a friendly greeting for a given name",
  {
    name: z.string().min(1).describe("Name of the person to greet"),
  },
  async ({ name }) => {
    return {
      content: [
        {
          type: "text",
          text: `Hello, ${name}! Your first MCP tool works.`,
        },
      ],
    };
  }
);

server.resource(
  "server-info",
  "marium://info",
  async (uri) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: "text/plain",
        text: "mcp-engineer-marium v0.1.0 — running locally over stdio.",
      },
    ],
  })
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("MCP server running on stdio...");
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});