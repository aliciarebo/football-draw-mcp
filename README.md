# FootballDraw MCP Server

A Model Context Protocol (MCP) server built with TypeScript, providing structured football standings, team information, and prediction scoring tools for AI agents.

## Overview

FootballDraw MCP demonstrates how AI agents can interact with deterministic business logic through standardized tool contracts.

The server uses simulated football data and scoring rules, allowing clients to execute tools without relying on external APIs or production environments.

## Features

- Custom MCP server and client implementation.
- STDIO transport using JSON-RPC.
- Tool discovery and autonomous tool selection.
- Input and output validation with Zod.
- Structured responses and error handling.
- Modular architecture with separation of concerns.
- Automated unit and integration testing.
- Automated code quality validation.

## Tech Stack

- Node.js
- TypeScript
- Model Context Protocol SDK v2
- Zod
- Vitest
- ESLint
- Prettier

## Available Tools

| Tool               | Description                                                                                      |
| ------------------ | ------------------------------------------------------------------------------------------------ |
| `get_standings`    | Retrieves simulated football league standings.                                                   |
| `get_team`         | Retrieves team information by name, supporting case-insensitive and accent-insensitive searches. |
| `calculate_points` | Calculates prediction points based on simulated scoring rules.                                   |

### Prediction Scoring

| Result                  | Points |
| ----------------------- | -----: |
| Exact score             |      5 |
| Correct match outcome   |      3 |
| Incorrect match outcome |      0 |

## Architecture

```text
src/
├── data/
├── models/
├── schema/
├── services/
├── tools/
├── server.ts
└── index.ts

tests/
├── helpers/
├── integration/
└── unit/
```

The application separates MCP tool definitions, validation schemas, business logic, and data sources.

Business services remain independent of the MCP protocol, making them reusable and easy to test.

## Getting Started

### Installation

```bash
npm ci
```

### Build

```bash
npm run build
```

### Start the MCP Server

```bash
npm start
```

The server communicates through STDIO and is designed to be launched by an MCP-compatible client.

## MCP Client Configuration

Example configuration for Codex:

```toml
[mcp_servers.footballDraw]
command = "node"
args = ["/absolute/path/to/football-draw-mcp/dist/index.js"]
```

Replace the example path with the absolute path to your compiled server.

## Testing

The project includes:

- 23 unit tests.
- 16 integration tests.
- 100% statement, branch, function, and line coverage across business services.

Integration tests use a real MCP client and STDIO transport to verify tool discovery, schema publication, tool execution, structured responses, and error handling.

```bash
npm run test:unit
npm run test:integration
npm run test:coverage
```

## Code Quality

Run all quality gates with:

```bash
npm run validate
```

This command validates TypeScript types, linting, formatting, compilation, automated tests, and configured coverage thresholds.

## Design Principles

- Separation of concerns.
- Strict TypeScript.
- Explicit input and output contracts.
- Deterministic business logic.
- Automated regression testing.
- No external API dependencies for simulated operations.

## Project Status

Educational and portfolio project focused on agentic software engineering, MCP integration, and reliable AI tooling.

## Author

**Alicia Rebollo**

Full Stack Developer | Angular, .NET & Agentic AI

GitHub: https://github.com/aliciarebo
