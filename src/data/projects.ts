import { LIVE } from "./site";

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  status: string;
  description: string;
  built?: string;
  tech: string[];
  live?: string;
  code?: string;
  /** /projects/<slug>.mp4 exists: loops in the card (poster is /projects/<slug>.webp). */
  video?: boolean;
  /** Honest label for what the media is. */
  mediaLabel?: string;
  /** "contain" shows the whole picture (for images with baked-in text); default crops to fill. */
  fit?: "cover" | "contain";
}

/** Newest first. Order here is the order on the page. Empty live/code means the button is hidden. */
export const featured: Project[] = [
  {
    slug: "omni",
    name: "JARVIS OMNI",
    tagline: "Voice AI desktop assistant for Windows",
    status: "Live demo site",
    description:
      "A Windows voice assistant that understands Hindi, English or both in one sentence. It reads the screen, plans steps and uses mouse and keyboard. Simple commands like volume or opening Chrome run locally without the AI model, and risky actions (delete, shell commands, sends) wait for an explicit yes.",
    built:
      "Python + Qt desktop app with a Ctrl+Space command bar. Deepgram Nova-3 streaming speech-to-text with local Whisper as backup. NVIDIA NIM language models (a fast chat model and a tool-calling model) with provider fallback. Replies stream sentence by sentence.",
    tech: ["Python", "Qt", "Deepgram", "NVIDIA NIM", "Whisper"],
    live: LIVE.omni,
    video: true,
    mediaLabel: "Demo reel",
  },
  {
    slug: "awaaz",
    name: "Awaaz",
    tagline: "Open-source Hinglish voice-agent platform",
    status: "Open source",
    description:
      "An open-source voice-agent platform for India in the style of Vapi/Retell, built for Hinglish conversations. Includes a 'Talk to Prince' agent you can speak to.",
    tech: ["Voice AI", "Speech-to-text", "LLM", "Text-to-speech"],
    live: LIVE.awaaz,
    code: "",
    video: true,
    mediaLabel: "Concept animation",
  },
  {
    slug: "hazir",
    name: "Hazir AI",
    tagline: "Live meeting and interview-practice copilot",
    status: "Early access",
    description:
      "A live meeting assistant made in India. It listens to the call, suggests what to say next, and can answer questions about what is on the screen. Built for meetings and interview practice, with low latency as the main goal.",
    built:
      "Real-time streaming speech-to-text, an LLM for suggestions, and a screen-reading mode for coding questions.",
    tech: ["Real-time STT", "LLM", "Screen understanding"],
    live: LIVE.hazir,
    mediaLabel: "Overlay on screen",
    fit: "contain",
  },
  {
    slug: "beoharilocal",
    name: "BeohariLocal",
    tagline: "Local delivery and home-services platform",
    status: "Live",
    description:
      "Three Android apps and a website for my town, Beohari (MP): a customer app to order from local shops and book home services, a shopkeeper app for orders, prices and stock, and a rider app with routes and UPI QR codes. Customers order without an account by pinning their location on a map.",
    built:
      "Flutter apps (customer, shop, delivery), Node.js backend, Neon Postgres, website on Vercel. APKs are served from the website.",
    tech: ["Flutter", "Node.js", "Neon Postgres", "Vercel"],
    live: LIVE.beoharilocal,
    mediaLabel: "Customer, shop and rider apps",
  },
  {
    slug: "options-desk",
    name: "Options Desk",
    tagline: "Angel One SmartAPI trading system",
    status: "Paper trading",
    description:
      "My personal index-options trading system on Angel One SmartAPI with a Flask dashboard: live market data, option-chain views and charts. It runs in paper-trading mode while I harden order handling and risk limits.",
    built:
      "Python + Flask dashboard, Angel One SmartAPI for market data and orders, paper-trading mode by default.",
    tech: ["Python", "Flask", "Angel One SmartAPI", "WebSocket"],
    code: "https://github.com/Prince8085/smart-api-trading-bot",
  },
];

export interface MoreProject {
  name: string;
  client?: boolean;
  line: string;
  tech: string;
  live?: string;
  code?: string;
}

export const more: MoreProject[] = [
  {
    name: "Saree Sansar",
    client: true,
    line: "Full-stack store with AI virtual try-on and a shopping assistant.",
    tech: "Next.js, FastAPI, Gemini Vision",
    live: "https://saree-sansar.vercel.app",
    code: "https://github.com/Prince8085/saree-sansar",
  },
  {
    name: "AAAFARM",
    client: true,
    line: "Offline-first wholesale billing app for AAA Farm, Katni.",
    tech: "React 19, PWA",
    live: "https://aaafarm.vercel.app",
    code: "https://github.com/Prince8085/AAAFARM",
  },
  {
    name: "God-Mode Job Hunter",
    line: "Autonomous job-search agent with LLM scoring and ATS auto-fill.",
    tech: "Python, Celery, Redis",
    code: "https://github.com/Prince8085/God-Mode-Job-Hunter",
  },
  {
    name: "Hyper3D Rodin Generator",
    line: "Text and image to 3D model web app with a Three.js preview.",
    tech: "Next.js, Three.js",
    code: "https://github.com/Prince8085/Hyper3D-Rodin-AI-Generator-",
  },
  {
    name: "AI Job Automator",
    line: "Job search automation SaaS with AI resume and cover letters.",
    tech: "Next.js, Clerk, Drizzle",
    live: "https://ai-job-automator.vercel.app",
    code: "https://github.com/Prince8085/AI-Job-Automator",
  },
  // Rows below are shown only when their text is filled in. Links are left empty until they are confirmed to work.
  { name: "RamGanga petrol pump app", client: true, line: "", tech: "" },
  {
    name: "Bhoomi",
    line: "Property marketplace app.",
    tech: "React Native, FastAPI, Clerk",
  },
  {
    name: "ReachFlow",
    line: "AI cold-email outreach tool.",
    tech: "NVIDIA NIM, QStash, Neon Postgres",
  },
  { name: "Sentinel", line: "", tech: "" },
  { name: "Averiq Lifesciences website", client: true, line: "Corporate website for a pharma company.", tech: "" },
  { name: "Code-made Reels", line: "Motion-graphics Reels rendered from code (Remotion / HTML).", tech: "" },
];

/** A row needs a description, plus at least a link for the ones the brief marks "only if filled with a link". */
export function visibleMore(): MoreProject[] {
  const needsLink = new Set(["Averiq Lifesciences website", "Code-made Reels"]);
  return more.filter((p) => p.line.trim() && (!needsLink.has(p.name) || p.live || p.code));
}
