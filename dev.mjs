// Try the door on your own computer: node dev.mjs [port]
import http from "node:http";
import { makeDoor } from "./door.js";
import site from "./site.js";

const door = makeDoor(site);
const port = Number(process.argv[2]) || 8888;
http.createServer(async (req, res) => {
  const response = await door(new Request(`http://localhost:${port}${req.url}`, { method: req.method }));
  res.writeHead(response.status, Object.fromEntries(response.headers));
  res.end(req.method === "HEAD" ? undefined : await response.text());
}).listen(port, "127.0.0.1", () => console.log(`AI door: http://localhost:${port}/door`));
