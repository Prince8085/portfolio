import { useState } from "react";
import { Download, FileText, GraduationCap, MapPin } from "lucide-react";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { Card } from "../ui/Card";
import { RevealGroup, RevealItem } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { SITE } from "@/src/data/site";

export function Education() {
  const [photoFailed, setPhotoFailed] = useState(false);
  return (
    <section id="education" className="section border-t border-line">
      <div className="container-x">
        <SectionHeading eyebrow="Education & resume">
          Where I <span className="accent-serif">studied</span>.
        </SectionHeading>

        <RevealGroup className="grid grid-cols-1 items-start gap-8 md:grid-cols-[200px_1fr] md:gap-12">
          <RevealItem>
            <div className="mx-auto aspect-[3/4] w-40 overflow-hidden rounded-2xl border border-line bg-surface md:w-full">
              {photoFailed ? (
                <div className="flex size-full items-center justify-center font-display text-5xl font-semibold tracking-tighter text-muted" role="img" aria-label="Prince Khatik">
                  PK
                </div>
              ) : (
                <img
                  src="/photo.jpg"
                  alt="Prince Khatik"
                  loading="lazy"
                  decoding="async"
                  width={200}
                  height={267}
                  onError={() => setPhotoFailed(true)}
                  className="size-full object-cover"
                />
              )}
            </div>
          </RevealItem>

          <div className="space-y-5">
            <RevealItem>
              <Card className="md:p-8">
                <div className="mb-4 flex items-start gap-3">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg border border-line text-accent-text">
                    <GraduationCap size={18} aria-hidden />
                  </span>
                  <div className="flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <h3 className="text-lg font-semibold md:text-xl">B.Tech in Computer Science, AI & Machine Learning</h3>
                      <Badge className="w-fit shrink-0">July 2021 - July 2025</Badge>
                    </div>
                    <p className="mt-1 font-medium text-accent-text">Madhav Institute of Technology and Science (MITS)</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                      <MapPin size={14} aria-hidden /> Gwalior, MP
                    </p>
                  </div>
                </div>
                <p className="text-[0.95rem] text-muted">
                  Coursework: Deep Learning, NLP, Distributed Systems, Data Structures & Algorithms, System Design, Software Engineering.
                </p>
              </Card>
            </RevealItem>

            <RevealItem>
              <Card className="flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-center md:p-8">
                <div>
                  <h3 className="text-lg font-semibold md:text-xl">Resume</h3>
                  <p className="text-sm text-muted">The latest version, as a PDF.</p>
                </div>
                <div className="flex w-full flex-wrap gap-3 sm:w-auto">
                  <Button href={SITE.resume} external variant="secondary" icon={<FileText size={16} aria-hidden />}>
                    View PDF
                  </Button>
                  <Button href={SITE.resume} download="Prince_Khatik_Resume.pdf" icon={<Download size={16} aria-hidden />}>
                    Download
                  </Button>
                </div>
              </Card>
            </RevealItem>
          </div>
        </RevealGroup>
      </div>
    </section>
  );
}
