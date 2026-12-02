import { clean, strip } from "@/lib/utils";

/**
 * Case studies. Edit this file, not the components.
 * Strings starting with "TODO" render as highlighted placeholders.
 * To add a real screenshot: put the file in /public/projects and fill in `image`.
 */
export type Project = {
  slug: string;
  title: string;
  /** One sentence: what it is and who it is for. */
  kicker: string;
  client: string;
  role: string;
  year: string;
  duration: string;
  stack: string[];
  /** Which wireframe to show until `image` is set. */
  mock: "dashboard" | "chat" | "api";
  /** Example: { src: "/projects/my-build-hub.png", alt: "...", width: 1600, height: 1000 } */
  image?: { src: string; alt: string; width: number; height: number };
  /** Shown in the browser-frame address bar. */
  /** Address shown in the browser frame. Leave empty to hide it. */
  displayUrl?: string;
  /** Draft projects are hidden everywhere (home, case study URL, sitemap) until you remove this flag. */
  draft?: boolean;
  /** Optional links. Buttons appear only when set. */
  links?: { live?: string; source?: string };
  /** Extra screens shown on the case study page. */
  gallery?: { src: string; alt: string; width: number; height: number; caption: string }[];
  /** The hardest technical problem on the project. */
  challenge: string;
  problem: string[];
  built: string[];
  result: string[];
};

const allProjects: Project[] = [
  {
    slug: "my-build-hub",
    title: "My Build Hub",
    kicker: "A web platform for managing a home build in Australia: budget, variations, claims, timeline, documents and photos in one place. I have been its main developer for 15+ months.",
    client: "TODO: owner or company name (or write 'Confidential')",
    role: "Main developer",
    year: "TODO: start year to now",
    duration: "15+ months",
    stack: ["React", "Redux Toolkit", "Node.js", "MongoDB", "Stripe"], // TODO: confirm this is the real stack
    mock: "dashboard",
    image: {
      src: "/projects/mbh-dashboard.webp",
      width: 1920,
      height: 1200,
      alt: "My Build Hub project dashboard showing budget totals, task and variation summaries, phase progress, key contacts and recent activity for a demo home build.",
    },
    links: {}, // TODO: { live: "https://...", source: "https://github.com/..." }
    gallery: [
      { src: "/projects/mbh-cost-management.webp", width: 1920, height: 1200, caption: "Cost management: budget breakdown by category with contract values and approved variations.", alt: "My Build Hub cost management screen with a budget breakdown table by category." },
      { src: "/projects/mbh-cash-flow.webp", width: 1920, height: 1200, caption: "Financial dashboard: monthly cash flow, cost breakdown, variations and claims.", alt: "My Build Hub financial dashboard with a monthly cash flow chart and summary cards." },
      { src: "/projects/mbh-timeline.webp", width: 1920, height: 1200, caption: "Timeline: Gantt chart with phases, dependencies, critical path and progress.", alt: "My Build Hub Gantt timeline with construction phases, task dependencies and progress bars." },
      { src: "/projects/mbh-assistant.webp", width: 1920, height: 1200, caption: "AI assistant: answers budget questions from the project's own data and links to the right screen.", alt: "My Build Hub AI assistant answering how a project is tracking against its budget, with links to related pages." },
      { src: "/projects/mbh-admin.webp", width: 1920, height: 1200, caption: "Admin panel: users, business accounts, subscription plans and Knowledge Hub content.", alt: "My Build Hub admin panel showing the Knowledge Hub FAQ management table." },
      { src: "/projects/mbh-pricing.webp", width: 1920, height: 1200, caption: "Public pricing page with subscription plans.", alt: "My Build Hub pricing page with Project Essentials, Project Advanced and Enterprise plans." },
      { src: "/projects/mbh-mobile.webp", width: 780, height: 1688, caption: "Mobile layout of the project dashboard.", alt: "My Build Hub project dashboard on a phone screen." },
    ],
    challenge: "TODO: the hardest technical problem on My Build Hub (for example billing edge cases, data model, performance).",
    problem: [
      "A home build has a lot of moving parts: a budget with variations and progress claims, a programme of trades, certifiers and suppliers, plus documents and site photos. My Build Hub puts them in one place for people building in Australia.",
      "TODO: Confirm who uses it (owner-builders, builders, consultants?) and describe the problem in their words.",
    ],
    built: [
      "I am the main developer. The product covers cost management (budget, variations, progress claims, supplier invoices, cash flow), a Gantt timeline, a document and photo hub, contacts and tasks, a Knowledge Hub, and an AI assistant that answers from the project's own data.",
      "There is an admin panel for users, business accounts, subscription plans, payment schedules, milestone templates and Knowledge Hub content, and a public pricing page with paid plans.",
      "TODO: Mark which of these you built yourself, and the one or two you are proudest of.",
    ],
    result: [
      "15+ months of continuous work on one product, as the main developer.",
      "TODO: One real result you can stand behind (time saved, errors removed, features shipped). Skip it if you have no real number.",
    ],
  },
  {
    slug: "ai-chatbot",
    draft: true, // hidden until you add screenshots and real details
    title: "AI chatbot with tool calling",
    kicker: "A chatbot site where the model can call real functions, built on the Gemini API.",
    client: "TODO: client name, or 'Personal project'",
    role: "Full-stack developer",
    year: "TODO: year",
    duration: "TODO: how long it took",
    stack: ["Gemini API", "LLM tool calling", "React", "Node.js"],
    mock: "chat",
    links: {}, // TODO: { live: "https://...", source: "https://github.com/..." }
    challenge: "Letting the model call real functions safely: validating tool arguments, handling failed calls, and keeping replies grounded in the tool result. TODO: add the specific challenge you hit.",
    problem: [
      "Most chatbots only answer from text. They can't look up an order, book a slot or change a record.",
      "TODO: What did this site need the chatbot to do, and for whom?",
    ],
    built: [
      "A chat interface in React and a Node.js back end that talks to the Gemini API.",
      "Tool calling: the model decides when a function is needed, my back end runs it, and the result goes back to the model to write the reply.",
      "TODO: Name the actual tools (for example 'look up order status', 'create a ticket').",
    ],
    result: [
      "TODO: What does it do in production? How many chats, how many tasks done without a human? Only use real numbers.",
    ],
  },
  {
    slug: "python-client-work",
    draft: true, // hidden until you add real details
    title: "Python back ends for Fiverr clients",
    kicker: "Flask and Django work for small teams and founders, delivered through one Fiverr gig.",
    client: "Various Fiverr clients",
    role: "Back-end developer",
    year: "TODO: first year to now",
    duration: "2+ years of orders",
    stack: ["Python", "Flask", "Django", "MongoDB"],
    mock: "api",
    links: {}, // TODO: { live: "https://...", source: "https://github.com/..." }
    challenge: "TODO: one technical problem you solved on a client order.",
    problem: [
      "Small teams and solo founders need a working back end but can't hire a full-time developer.",
      "TODO: Name two or three typical jobs (for example an API for a mobile app, a scraper, a payment hook).",
    ],
    built: [
      "APIs, integrations and fixes in Flask and Django, scoped and delivered per order.",
      "TODO: Pick one order you can describe (no client names needed) and say what you built.",
    ],
    result: [
      "Part of 37 five-star reviews on Fiverr (Level 2 seller).",
      "TODO: Paste one real review quote here, taken from the public Fiverr page.",
    ],
  },
];

/** What the site renders: drafts removed and unfilled TODO text stripped out. */
export const projects: Project[] = allProjects
  .filter((p) => !p.draft)
  .map((p) => ({
    ...p,
    client: strip(p.client),
    year: strip(p.year),
    duration: strip(p.duration),
    challenge: strip(p.challenge),
    problem: clean(p.problem),
    built: clean(p.built),
    result: clean(p.result),
  }));

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
