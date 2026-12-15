// Serves the AI door on Netlify at /door, /door/... and /llms.txt.
import { makeDoor } from "../../door.js";
import site from "../../site.js";

const door = makeDoor(site);

export default async (req) => door(req);

export const config = {
  path: ["/door", "/door/*", "/llms.txt"],
  method: ["GET", "HEAD"],
  // Per visitor address. A person or an assistant reading a few pages never comes near
  // this; a script sweeping every page slows to a crawl.
  rateLimit: { action: "rate_limit", aggregateBy: ["ip", "domain"], windowSize: 60, windowLimit: 30 },
};
