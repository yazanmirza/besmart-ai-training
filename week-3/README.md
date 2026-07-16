# MCP n8n Integration Tool

This project demonstrates a custom Model Context Protocol (MCP) server that connects with an n8n workflow.

The MCP tool sends data to an n8n webhook, the workflow processes the data, and the response is returned back to the MCP server.

---

## Project Overview

The goal of this project is to build a custom MCP tool that can communicate with external automation workflows.

The implemented flow:

MCP Tool  
↓  
n8n Webhook  
↓  
Data Processing  
↓  
Webhook Response  
↓  
MCP Response

---

## Technologies Used

- Node.js
- Model Context Protocol (MCP)
- n8n
- Axios
- Zod
- JavaScript

---

## Project Structure

```
mcp-tools/
│
├── server.js
├── mcp.config.json
├── package.json
├── package-lock.json
├── README.md
└── .gitignore
```

---

## MCP Tool

### trigger_n8n_workflow

A custom MCP tool that sends data to an n8n webhook.

### Input Parameters

The tool accepts:

- `name`
- `message`

Example input:

```json
{
  "name": "Yazan",
  "message": "Test from MCP"
}
```

---

## n8n Workflow

The n8n workflow contains:

### 1. Webhook Node

Receives incoming data from the MCP tool.

### 2. Edit Fields Node

Processes and prepares the response data.

### 3. Respond to Webhook Node

Returns the final response back to MCP.

---

## Example Response

```json
{
  "status": "success",
  "response": "Workflow executed successfully from MCP"
}
```

---

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd mcp-tools
```

Install dependencies:

```bash
npm install
```

---

## Running the MCP Server

Start the MCP Inspector:

```bash
mcp-inspector node server.js
```

The MCP server will start and allow testing of the custom tool.

---

## Configuration

The MCP server configuration is stored in:

```
mcp.config.json
```

Example:

```json
{
  "mcpServers": {
    "my-mcp-tools": {
      "command": "node",
      "args": [
        "server.js"
      ]
    }
  }
}
```

---

## How It Works

1. The user calls the `trigger_n8n_workflow` MCP tool.
2. MCP sends the provided data using an HTTP POST request.
3. n8n receives the request through the webhook.
4. n8n processes the incoming data.
5. n8n sends a response back.
6. MCP displays the returned result.

---

## Learning Outcomes

Through this project, the following concepts were implemented:

- Creating a custom MCP server.
- Building custom MCP tools.
- Connecting MCP with external APIs.
- Integrating MCP with n8n automation workflows.
- Implementing a complete round-trip communication flow.

