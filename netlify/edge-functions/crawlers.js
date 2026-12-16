// Turns bulk crawlers away from the AI door's search results, before the door function
// runs. robots.txt asks them first; a crawler can take a day to notice, and every page
// the door builds may count against your hosting plan.
//
// Netlify runs this only when the visitor's user-agent names one of these crawlers, so
// people, and assistants helping a person (ChatGPT-User, Claude-User and the like),
// never pass through it. The names match the list in robots.txt; a test checks that.
const CRAWLERS = [
  "AhrefsBot", "Amazonbot", "Applebot", "Baiduspider", "bingbot", "Bytespider", "CCBot", "ClaudeBot",
  "Claude-SearchBot", "cohere-training-data-crawler", "DataForSeoBot", "Diffbot", "Google-CloudVertexBot",
  "Googlebot", "GoogleOther", "GPTBot", "ImagesiftBot", "[Mm]eta-[Ee]xternal[Aa]ds", "[Mm]eta-[Ee]xternal[Aa]gent", "[Mm]eta-[Ww]eb[Ii]ndexer",
  "MJ12bot", "OAI-SearchBot", "omgili", "PerplexityBot", "PetalBot", "SemrushBot", "Timpibot", "YandexBot",
];

export default async (req) => {
  // One place's page is open to everyone; several together is a search.
  const { pathname } = new URL(req.url);
  if (pathname.startsWith("/door/place/") && !/,|%2c/i.test(pathname)) return undefined;
  return new Response([
    "# Not for crawlers",
    "",
    "Search results here are for people, and for assistants helping a person. Crawlers are welcome on the start, about, category, place-list and single-place pages. The rules are in /robots.txt.",
    "",
  ].join("\n"), {
    status: 403,
    headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-store" },
  });
};

export const config = {
  path: ["/door/events/*", "/door/listings/*", "/door/place/*"],
  header: { "user-agent": CRAWLERS.join("|") },
  // If this ever breaks, let the request through: the door matters more than the gate.
  onError: "bypass",
};
