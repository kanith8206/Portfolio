"use client";

import { Briefcase, CheckCircle2 } from "lucide-react";
import { experience } from "@/data/experience";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      aria-label="Experience and internships"
      className="scroll-mt-24 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title={
            <>
              Where I&apos;ve <span className="text-primary">worked &amp; learned.</span>
            </>
          }
          description="Professional experience and internships — listed with roles and responsibilities only when verified."
        />

        <div className="relative">
          {/* Timeline spine */}
          <span
            aria-hidden="true"
            className="absolute bottom-2 left-[1.05rem] top-2 w-px bg-gradient-to-b from-violet-300 via-border to-transparent sm:left-[1.3rem]"
          />

          <ol className="space-y-8">
            {experience.map((item, i) => (
              <li key={item.company} className="relative">
                <Reveal delay={0.08 * i}>
                  <article className="relative pl-14 sm:pl-20">
                    {/* Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 flex h-9 w-9 items-center justify-center rounded-full border border-primary/30 bg-white text-primary shadow-sm sm:h-11 sm:w-11"
                    >
                      <Briefcase className="h-4 w-4 sm:h-5 sm:w-5" />
                    </span>

                    <div className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.35)] sm:p-7">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="font-display text-lg font-bold text-foreground">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 text-sm font-medium text-primary">
                            {item.company}
                          </p>
                        </div>
                        <span className="rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                          {item.period}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                        {item.summary}
                      </p>

                      <ul className="mt-4 space-y-2.5">
                        {item.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5 text-sm text-foreground/85">
                            <CheckCircle2
                              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                              aria-hidden="true"
                            />
                            {r}
                          </li>
                        ))}
                      </ul>

                      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies used">
                        {item.tags.map((tag) => (
                          <li
                            key={tag}
                            className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground"
                          >
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
