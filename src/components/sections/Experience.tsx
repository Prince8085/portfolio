import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const VISIBLE = 4;

const experiences = [
  {
    role: "Full Stack & AI Development Intern",
    company: "PlenzoNow",
    website: "",
    period: "Jan 2026 - Jul 2026",
    details: [
      "Developed and deployed full-stack web features using React, Node.js, and AI APIs — shipped 5+ feature modules within the internship.",
      "Integrated AI-powered automation (LLM content generation, smart search) into the product — reduced manual processing by 35%.",
      "Collaborated on REST API development, database optimization, and end-to-end testing with 80%+ code coverage.",
    ],
  },
  {
    role: "Founder & Lead Software Engineer",
    company: "Innovix Solutions (MSME Registered)",
    website: "https://innovixsolutions.in",
    period: "Jan 2024 - Present",
    details: [
      "Founded AI software studio; architected and shipped 8+ production applications using Python, TypeScript, React, Next.js, FastAPI, Node.js, PostgreSQL - deployed on AWS infrastructure.",
      "Designed microservices architecture with Redis Pub/Sub message queues, Celery async workers, API Gateway with rate limiting, and OAuth 2.0 - reducing API latency by 30% and database load by 45%.",
      "Engineered multi-model LLM inference routing (Gemini / GPT-4 / Qwen) with Function Calling, RAG pipelines (ChromaDB), and SSE / WebSocket streaming - cutting inference costs by 40%.",
      "Delivered AAAFARM wholesale mandi billing PWA (React 19, offline-first) and Averiq Lifesciences corporate site (Next.js) — both serving live business users in production.",
      "Deployed on AWS EC2 (Docker, Nginx, SSL), Lambda serverless functions, S3 + CloudFront CDN, with CloudWatch monitoring and LangSmith LLM observability.",
      "Maintained 85%+ test coverage (PyTest), CI/CD pipelines (GitHub Actions), feature flags for staged rollouts, and OpenAPI / Swagger API documentation.",
      "Led and mentored a team of 10+ software engineering and AI interns, supervising technical guidance sessions, reviewing pull requests, and ensuring production-ready deliverables.",
    ],
  },
];

function Role({ exp, id }: { exp: (typeof experiences)[number]; id: string }) {
  const [expanded, setExpanded] = useState(false);
  const extra = exp.details.length - VISIBLE;
  const shown = expanded ? exp.details : exp.details.slice(0, VISIBLE);
  return (
    <Card spotlight={false} className="md:p-8">
      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h3 className="text-xl font-semibold md:text-2xl">{exp.role}</h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-accent-text">
            <span className="font-medium">{exp.company}</span>
            {exp.website && (
              <a
                href={exp.website}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${exp.company} website (opens in a new tab)`}
                className="inline-flex items-center gap-0.5 text-sm text-muted transition-colors duration-300 hover:text-accent-text"
              >
                Visit site <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
          </p>
        </div>
        <Badge className="w-fit shrink-0">{exp.period}</Badge>
      </div>

      <ul id={id} className="space-y-3">
        {shown.map((d) => (
          <li key={d} className="flex items-start gap-3 text-[0.95rem] text-muted">
            <span aria-hidden className="mt-2.5 size-1 shrink-0 rounded-full bg-accent" />
            <span>{d}</span>
          </li>
        ))}
      </ul>

      {extra > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((e) => !e)}
          aria-expanded={expanded}
          aria-controls={id}
          className="mt-5 rounded-full border border-line px-4 py-1.5 text-sm font-medium transition-colors duration-300 hover:border-accent/60 hover:text-accent-text"
        >
          {expanded ? "Show less" : `Show ${extra} more`}
        </button>
      )}
    </Card>
  );
}

export function Experience() {
  return (
    <section id="experience" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Experience" lead="Founding, building and shipping AI-driven software for real users.">
          Building <span className="accent-serif">production</span> AI.
        </SectionHeading>

        <RevealGroup className="space-y-5">
          {experiences
            .slice()
            .reverse()
            .map((exp, i) => (
              <RevealItem key={exp.role}>
                <Role exp={exp} id={`exp-${i}`} />
              </RevealItem>
            ))}
        </RevealGroup>
      </div>
    </section>
  );
}
