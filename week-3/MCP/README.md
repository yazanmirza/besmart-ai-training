# MCP n8n Integration Tool

This project demonstrates a custom Model Context Protocol (MCP) server that connects with an n8n workflow.

The MCP tool sends data to an n8n webhook, the workflow processes the data, and the response is returned back to the MCP server.

---

# Project Overview

The goal of this project is to build a custom MCP tool that communicates with external automation workflows.

The implemented flow:

```
MCP Tool
    ↓
n8n Webhook
    ↓
Data Processing
    ↓
Webhook Response
    ↓
MCP Response
```

---

# Technologies Used

- Node.js
- Model Context Protocol (MCP)
- n8n
- Axios
- Zod
- JavaScript

---

# Project Structure

```
week-3/
│
├── server.js
├── mcp.config.json
├── package.json
├── package-lock.json
├── README.md
└── screenshots/
    ├── mcp-success.png
    └── n8n-response.png
```

---

# MCP Tool

## trigger_n8n_workflow

A custom MCP tool that sends data to an n8n webhook.

## Input Parameters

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

# n8n Workflow

The n8n workflow contains three main nodes:

## 1. Webhook Node

Receives incoming data from the MCP server using an HTTP POST request.

## 2. Edit Fields Node

Processes the incoming data and prepares the response.

## 3. Respond to Webhook Node

Returns the final response back to the MCP server.

---

# Example Response

```json
{
  "status": "success",
  "response": "Workflow executed successfully from MCP"
}
```

---

# Testing & Results

The MCP server was successfully tested using MCP Inspector.

## Execution Flow

```
MCP Tool
    ↓
HTTP POST Request
    ↓
n8n Webhook
    ↓
n8n Workflow Execution
    ↓
Response Returned to MCP
```

---

# MCP Inspector Test

The custom MCP tool successfully connected and executed the workflow.

![MCP Success](screenshots/mcp-success.png)

---

# n8n Workflow Response

The n8n workflow processed the request and returned a successful response.

![n8n Response](screenshots/n8n-response.png)

---

# Installation

Clone the repository:

```bash
git clone <repository-url>
```

Navigate to the project folder:

```bash
cd week-3
```

Install dependencies:

```bash
npm install
```

---

# Running the MCP Server

Start the MCP server using:

```bash
mcp-inspector node server.js
```

The MCP Inspector will open and allow testing of the custom MCP tool.

---

# Configuration

The MCP server configuration is stored in:

```
mcp.config.json
```

Example configuration:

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

# How It Works

1. The user calls the `trigger_n8n_workflow` MCP tool.
2. MCP receives the provided input parameters.
3. The MCP server sends the data using an HTTP POST request.
4. n8n receives the request through the webhook.
5. n8n processes the incoming data.
6. n8n returns the response back to MCP.
7. MCP displays the final result.

---
