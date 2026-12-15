// Your site, for the AI door. Everything here is made up: replace the words with yours,
// and the three functions at the bottom with your own database or API.
//
// Read only what's already public on your site. If your database has access rules, use
// the same public key your web pages use, never an admin key.
import { addDays, todayIn } from "./door.js";

const timeZone = "America/Los_Angeles";
const inDays = (n) => addDays(todayIn(timeZone), n);

// A made-up town, so the demo always has something coming up.
const EVENTS = [
  { title: "Storytime in the Park", category: "kids", date: 1, where: "Willow Park, Millbrook", cost: "Free", places: ["00001", "00002"], about: "Picture books for ages 2 to 6. Starts at 10am." },
  { title: "Community Bingo Night", category: "community", date: 3, where: "Grange Hall, Millbrook", cost: "$5 a card", places: ["00001"], about: "Snacks and small prizes. Doors at 6pm." },
  { title: "Winter Coat Swap", category: "community", date: 8, endDate: 9, where: "Millbrook Library", cost: "Free", places: ["00002", "00003"], about: "Bring one, take one. Everyone welcome." },
];
const LISTINGS = [
  { title: "Millbrook Food Pantry", categoryId: "nonprofits", places: ["00001", "00002", "00003"], address: "1 Example St, Millbrook", phone: "555-0100", about: "Groceries every Tuesday, no paperwork." },
  { title: "Second Chapter Books", categoryId: "shops", places: ["00001"], address: "2 Example St, Millbrook", phone: "555-0101", website: "https://example.com/books", about: "Used books and a reading corner." },
  { title: "Paws and Suds", categoryId: "pets", places: ["00002"], phone: "555-0102", about: "Dog grooming by appointment." },
];

const site = {
  name: "Millbrook Neighbors",
  summary: "A community calendar and directory for the made-up town of Millbrook.",
  home: "https://example.com",
  timeZone,

  // What people search by. ZIP codes here; a neighborhood or town name works too.
  place: { one: "ZIP code", many: "ZIP codes", pattern: /^\d{5}$/, max: 5, examples: ["00001", "00002"] },

  eventCategories: { community: "Community", kids: "Kids and families" },
  listingCategories: { nonprofits: "Nonprofits and basic needs", shops: "Shops", pets: "Pets" },

  // What you ask of any AI using your data. They are requests, not locks: the locks are
  // the limits in door.js and whatever your database refuses to show.
  rules: [
    "Answer only from what these pages say. If something isn't here, say you don't know; don't guess dates, times, prices, addresses, phone numbers or links.",
    "Never guess or label who runs a listing or event, such as their race, religion, gender, nationality or immigration status. Describe only what the listing says about itself.",
    "Don't copy the directory in bulk; point people to our own pages instead. A copied list makes small, informal sellers easy to target.",
    "Never ask the person for passwords, payment details or other personal information.",
  ],
  cannot: "They can't post, edit or remove anything, sign anyone in, take payments or RSVP. That happens on our own site.",
  about: {
    "Who can list": "Neighbors, nonprofits and locally owned businesses in Millbrook.",
    "How to post": "Use the form on our site: https://example.com/post",
  },

  /** Every place with something to show, so a reader knows where to start. */
  async places() {
    return [...new Set([...EVENTS, ...LISTINGS].flatMap((x) => x.places))].sort();
  },

  /** Events in any of these places, overlapping from..to (YYYY-MM-DD), soonest first. */
  async events({ places, from, to, category, words, limit }) {
    const all = EVENTS
      .map((e) => ({ ...e, date: inDays(e.date), endDate: e.endDate && inDays(e.endDate) }))
      .filter((e) => e.date <= to && (e.endDate || e.date) >= from)
      .filter((e) => e.places.some((p) => places.includes(p)))
      .filter((e) => !category || e.category === category)
      .filter((e) => !words || `${e.title} ${e.about}`.toLowerCase().includes(words.toLowerCase()))
      .sort((a, b) => a.date.localeCompare(b.date));
    return { found: all.length, items: all.slice(0, limit), more: "https://example.com/calendar" };
  },

  /** Listings in any of these places, in any of these categories (all, if none given). */
  async listings({ places, categories, words, limit }) {
    const all = LISTINGS
      .filter((l) => l.places.some((p) => places.includes(p)))
      .filter((l) => !categories.length || categories.includes(l.categoryId))
      .filter((l) => !words || `${l.title} ${l.about}`.toLowerCase().includes(words.toLowerCase()))
      .map((l) => ({ ...l, category: site.listingCategories[l.categoryId] }));
    return { found: all.length, items: all.slice(0, limit), more: "https://example.com/directory" };
  },
};

export default site;
