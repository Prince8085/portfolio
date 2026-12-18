import { BrainCircuit, Server, Workflow, Zap } from "lucide-react";
import { Card } from "../ui/Card";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

const skills = [
  {
    title: "AI Agents & LLM Systems",
    icon: BrainCircuit,
    description: "Autonomous agents with multi-modal inputs, Gemini/GPT-4/Qwen routing, function calling, and low-latency RAG pipelines with ChromaDB.",
    tags: ["LangChain", "RAG & ChromaDB", "Multi-Model Routing", "OpenCV"],
  },
  {
    title: "Distributed Microservices",
    icon: Server,
    description: "High-throughput asynchronous services with FastAPI, Redis Pub/Sub, Celery workers, API Gateway rate-limiting, and OAuth 2.0 authentication.",
    tags: ["FastAPI (Async)", "Redis Pub/Sub", "Celery Queues", "AWS Lambda"],
  },
  {
    title: "Full Stack Engineering",
    icon: Workflow,
    description: "Client apps and SaaS dashboards with Next.js 15, React 19, real-time WebSockets, offline-first PWAs, and Three.js 3D viewports.",
    tags: ["React 19", "Next.js 15", "WebSockets", "Three.js"],
  },
  {
    title: "Production Ops & AI Observability",
    icon: Zap,
    description: "Production infrastructure on AWS (EC2, S3, CloudFront), PyTest testing, CI/CD pipelines, and LangSmith LLM evaluation guardrails.",
    tags: ["AWS & Docker", "PyTest", "GitHub Actions", "LangSmith"],
  },
];

export function About() {
  return (
    <section id="about" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="About">
          Systems thinking, <span className="accent-serif">product</span> execution.
        </SectionHeading>

        <RevealGroup>
          <RevealItem>
            <p className="prose-w mb-10 text-muted">
              I design systems that solve real business problems. I've been shipping production apps for clients and my own products since January 2024,
              across retail, pharma and local services, and I focus on resilient, scalable and autonomous AI infrastructure.
            </p>
          </RevealItem>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {skills.map((s) => (
              <RevealItem key={s.title} className="flex">
                <Card className="flex w-full flex-col p-5">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="flex size-9 items-center justify-center rounded-lg border border-line text-accent-text">
                      <s.icon size={18} aria-hidden />
                    </span>
                    <h3 className="text-base font-semibold tracking-tight">{s.title}</h3>
                  </div>
                  <p className="mb-4 text-sm text-muted">{s.description}</p>
                  <ul className="mt-auto flex flex-wrap gap-1.5" aria-label="Skills">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-md bg-fg/[0.05] px-2 py-1 font-mono text-xs text-muted">
                        {t}
                      </li>
                    ))}
                  </ul>
                </Card>
              </RevealItem>
            ))}
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
