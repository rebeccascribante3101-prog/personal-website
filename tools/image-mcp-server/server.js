import { serveStdio } from "@modelcontextprotocol/server/stdio";
import { createServer } from "./index.js";

serveStdio(createServer, {
  onerror: (error) => console.error("Image MCP transport error:", error.name || "UnknownError"),
});
console.error("Portfolio image MCP server started over stdio.");
