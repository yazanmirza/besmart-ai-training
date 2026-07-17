import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import axios from "axios";

const server = new McpServer({
  name: "my-mcp-tools",
  version: "1.0.0",
});

server.tool(
  "trigger_n8n_workflow",
  "Send data to n8n webhook",
  {
    name: z.string(),
    message: z.string(),
  },
  async ({ name, message }) => {

    const response = await axios.post(
      "https://yazanmirza.app.n8n.cloud/webhook-test/82b6996c-68b2-4fb7-b87f-0c43c558bbad",
      {
        name,
        message,
      }
    );

    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(response.data, null, 2),
        },
      ],
    };
  }
);


const transport = new StdioServerTransport();

await server.connect(transport);
