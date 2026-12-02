import { clean, strip } from "@/lib/utils";

/**
 * Site-wide content. Edit this file, not the components.
 * Any string starting with "TODO" is rendered as a highlighted placeholder.
 */
export const site = {
  name: "Muhammad Sajid",
  shortName: "Sajid",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://msajid-dev.vercel.app").replace(/\/$/, ""), // change this (or set NEXT_PUBLIC_SITE_URL) when you add a custom domain
  title: "Muhammad Sajid: freelance full-stack developer for SaaS billing, admin panels and AI chat",
  description:
    "Freelance full-stack developer in Islamabad. I fix Stripe billing, build admin panels and ship AI chatbots with LLM tool calling for startups and SaaS teams.",
  location: "Islamabad, Pakistan",
  timezone: "UTC+5",
  email: "msajidnaizi@gmail.com",
  bookingUrl: "", // TODO: add a Cal.com / Calendly link. The "Book a call" buttons stay hidden while this is empty.
  social: {
    fiverr: "https://www.fiverr.com/msajidnaizi",
    github: "https://github.com/msajid103",
    linkedin: "https://www.linkedin.com/in/msajid04",
  },
};

export const nav = [
  { href: "/#work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export const proof = {
  line: "37 five-star reviews on Fiverr. 15+ months as main developer on a long-term SaaS product, My Build Hub.",
  facts: [
    { k: "Based in", v: `${site.location} (${site.timezone})` },
    { k: "Recently", v: "Remote software engineer, CodetoKloud (US), Apr to Jun 2026" },
    { k: "Study", v: "MS Software Engineering, FAST Islamabad" },
    { k: "Client work", v: "2+ years, mostly through Fiverr (Level 2 seller, 5.0 rating)" },
  ],
};

export const services = [
  {
    title: "Stripe billing",
    body: "Subscriptions, one-off payments, webhooks, failed-payment handling, invoices and plan changes. I fix existing setups as well as build new ones.",
  },
  {
    title: "Admin panels",
    body: "Internal tools so your team can manage users, plans, refunds and content without asking a developer or editing the database.",
  },
  {
    title: "AI chatbots and agents",
    body: "Chat that can do things, not only talk. LLM tool calling with the Gemini API, wired to your own data and actions.",
  },
  {
    title: "Full-stack product work",
    body: "Ongoing development on React and Node.js apps, or Python (Flask, Django) back ends. Features, bug fixes and clean-up.",
  },
];

export const techGroups = [
  { label: "Front end", items: ["React", "Redux Toolkit", "Next.js", "Tailwind CSS"] },
  { label: "Back end", items: ["Node.js", "Python", "Flask", "Django"] },
  { label: "Data", items: ["MongoDB"] },
  { label: "Payments and AI", items: ["Stripe", "Gemini API", "LLM tool calling"] },
];

const aboutRaw = {
  intro:
    "I'm Sajid, a freelance full-stack developer in Islamabad. I work on the parts of a SaaS product that handle money, support and day-to-day operations.",
  paragraphs: [
    "I started taking client work on Fiverr and it turned into more than two years of steady projects. That adds up to 37 five-star reviews and a Level 2 seller badge.",
    "For the last 15+ months I've been the main developer on My Build Hub, a long-term SaaS product. Staying on one product that long teaches you things quick projects don't. You live with your own decisions, so you learn to make boring, safe ones.",
    "From April to June 2026 I worked remotely as a software engineer for CodetoKloud, a US company. I'm also doing an MS in Software Engineering at FAST Islamabad.",
    "TODO: Add 2 to 3 sentences in your own voice. Why you prefer long-term work, what you say no to, or how you like to run a project. Keep it true and a bit personal.",
  ],
  working: [
    "I write to you in plain English and say what I don't know.",
    "I'll tell you if a feature isn't worth building yet.",
    "TODO: Add your real working hours, reply time and how you handle time zones with US clients.",
  ],
};

/** Shown in the hero pill. Set to "" to hide it. */
const availabilityRaw = "Open to new projects"; // TODO: confirm this is true, or change/clear it

/** Newest first. Strings starting with TODO render as placeholders. */
const experienceRaw = [
  {
    role: "Remote Software Engineer",
    org: "CodetoKloud (US)",
    period: "Apr to Jun 2026",
    points: ["TODO: What you worked on and shipped in these three months."],
  },
  {
    role: "Main developer",
    org: "My Build Hub",
    period: "15+ months",
    points: [
      "Lead developer on a long-term SaaS product: new features, fixes and keeping it running.",
      "TODO: Your biggest contribution there (billing, admin panel, performance...).",
    ],
  },
  {
    role: "Freelance full-stack developer",
    org: "Fiverr and direct clients",
    period: "2+ years",
    points: [
      "37 five-star reviews on Fiverr, Level 2 seller, 5.0 rating.",
      "TODO: One achievement, such as a repeat client or a hard job you delivered.",
    ],
  },
  {
    role: "MS Software Engineering",
    org: "FAST Islamabad",
    period: "TODO: years",
    points: [],
  },
];

/**
 * Fiverr proof. Copy these from your public Fiverr profile. Nothing is shown until filled in.
 * - level: for example "Level 2" or "Top Rated" (leave "" to hide)
 * - rating: for example "5.0" (leave "" to hide)
 * - reviews: paste real reviews word for word. The "Client reviews" section appears when this has entries.
 */
export const fiverr = {
  level: "Level 2 seller",
  rating: "5.0",
  reviewCount: 37,
  reviews: [] as { quote: string; name: string; country?: string; gig?: string }[],
  // Example entry:
  // { quote: "Exact text of the review.", name: "Buyer name as shown on Fiverr", country: "United States", gig: "Python" },
};

/** Cleaned exports: unfilled TODO text never reaches the pages. */
export const about = {
  intro: aboutRaw.intro,
  paragraphs: clean(aboutRaw.paragraphs),
  working: clean(aboutRaw.working),
};
export const availability = strip(availabilityRaw);
export const experience = experienceRaw.map((e) => ({ ...e, period: strip(e.period), points: clean(e.points) }));
