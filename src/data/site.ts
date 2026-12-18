export const SITE = {
  name: "Prince Khatik",
  // The first address is the one on the resume and the one used for every "Email" button.
  email: "princekachhwaha105@gmail.com",
  emailAlt: "kachhwahaprince@gmail.com",
  resume: "/Prince_Khatik_Resume.pdf",
  github: "https://github.com/prince8085",
  linkedin: "https://linkedin.com/in/prince-kachhwaha-",
  whatsapp: "https://wa.me/918085654567",
  location: "Beohari, Madhya Pradesh",
} as const;

/** Links used by the hero proof chips. An empty link is hidden, never invented. */
export const LIVE = {
  omni: "https://omni.princekachhwaha.tech",
  beoharilocal: "https://beoharilocal.princekachhwaha.tech",
  awaaz: "https://awaaz.princekachhwaha.tech",
  hazir: "https://hazir.princekachhwaha.tech",
} as const;

/** Used by the "Prince in 20 seconds" panel. Same facts as the hero and projects, nothing new. */
export const RECRUITER_SUMMARY = {
  role: "Full Stack & AI Engineer, founder of Innovix Solutions",
  lookingFor: "Remote AI Engineer roles · Bengaluru OK",
  stack: ["Python", "TypeScript", "React", "Next.js", "FastAPI", "Node.js", "LLMs & RAG", "AWS"],
  highlights: ["JARVIS OMNI, voice AI for Windows", "Hazir AI, live meeting copilot", "BeohariLocal, 3 apps + website"],
} as const;
