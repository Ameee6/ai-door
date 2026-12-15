# The AI door

Plain-text pages that let any AI assistant search a community site by opening links.

Say you run a local calendar or directory. Someone asks their AI "what's happening near me this weekend?" The AI has to find your site, work out your search form, and read a page built for people. Often it can't, so it guesses. The AI door gives it a page it can read, with the choices in the address:

```
/door/events/97222/this-weekend
/door/listings/97222?categories=pets
```

There's no key, no login and no special connection. The answer comes back with links to your own pages, so people still end up with you.

**See one working:** [Zip and a Mile's AI door](https://agent.zipandamile.com/door). Zip is a community calendar and directory, and this kit is a cleaned-up, general version of its door.

## Try it

You need [Node.js](https://nodejs.org) 20 or newer. There's nothing to install.

```sh
npm start        # then open http://localhost:8888/door
npm test
```

The demo is a made-up town called Millbrook.

## Use it for your site

1. **Edit `site.js`.** Put in your site's name, categories and rules, then replace the three functions at the bottom (`places`, `events`, `listings`) with calls to your own database or API. Read only what's already public, with the same public key your web pages use.
2. **Edit `public/robots.txt`** if your crawler rules are different.
3. **Publish it.** `netlify.toml` and `netlify/functions/door.mjs` are ready for Netlify. Zip's own door runs there. This general copy has been tested on a computer but not yet published anywhere, so check it after you deploy. Other hosts that use web `Request` and `Response` should work too:
   ```js
   import { makeDoor } from "./door.js";
   import site from "./site.js";
   const door = makeDoor(site); // door(request) returns a response
   ```
4. **Hang a sign.** AIs find the door by links. On each of your pages, add a line like "Using an AI assistant? It can look up local events here," linked to that place's door page (`/door/place/97222`). Link it from your own `/llms.txt` too.

## What's in it

| File | What it does |
|---|---|
| `door.js` | The pages, dates, limits and error messages. No dependencies. |
| `site.js` | Your site: words, rules, and the three functions that fetch your data. |
| `public/robots.txt` | Lets assistants helping a person read everything, and asks bulk crawlers to skip the results. |
| `netlify/functions/door.mjs` | Serves it on Netlify, with a limit per visitor. |
| `netlify/edge-functions/crawlers.js` | On Netlify, turns away bulk crawlers that open results anyway. Assistants and people never pass through it. |
| `dev.mjs` | Runs it on your own computer. |

## What we learned building it

- **Write every link out in full.** Some assistants only open links they've already seen. A page of ready-made links for each place is what lets them search at all.
- **Use the community's clock.** Servers often run on UTC, where "today" turns into tomorrow in the middle of the afternoon.
- **Keep posted text on one line.** Otherwise someone's event description can start a heading of its own and pass for your instructions. Don't repeat a bad address back to the reader either, for the same reason.
- **Crawlers arrive fast.** An AI company's crawler found Zip's door within about an hour of launch and followed every link. Have your `robots.txt` in place first, but a crawler can take a day to notice a change to it, which is why there's a gate as well. Many free hosting plans count each page a function builds, so know your plan's limit and what happens when you reach it. If your main site shares the account, they share the limit.
- **Small pages protect people.** There's no page that lists everything, and each shows at most 10 results. A copied directory makes small, informal sellers easy to target.

## What it can't promise

The rules on the start page are requests. A well-behaved assistant follows them; nothing here can force one to. The same goes for `robots.txt`. The real protection is what your database refuses to show, so never put anything private behind the door.

## Where it came from

The idea and the rules came from the person who runs [Zip and a Mile](https://zipandamile.com). Claude Code wrote the code with them. It was built for the Open Agentic Web Challenge in December 2026.

MIT license: use it, change it, share it.
