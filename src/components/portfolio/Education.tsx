"use client";

import { GraduationCap, School } from "lucide-react";
import { education } from "@/data/experience";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const ICONS = [GraduationCap, School];

export function Education() {
  return (
    <section id="education" aria-label="Education" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Education"
          title={
            <>
              The academic <span className="text-primary">foundation.</span>
            </>
          }
        />

        <div className="grid gap-5 md:grid-cols-2">
          {education.map((item, i) => {
            const Icon = ICONS[i] ?? GraduationCap;
            return (
              <Reveal key={item.title} delay={0.08 * i} className="h-full">
                <article
                  className={`relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-all hover:-translate-y-1 sm:p-7 ${
                    item.current
                      ? "border-primary/30 bg-gradient-to-br from-accent via-white to-white shadow-[0_20px_44px_-24px_rgba(124,58,237,0.35)]"
                      : "border-border bg-card hover:border-primary/30 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.35)]"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                        item.current ? "bg-primary text-primary-foreground" : "bg-accent text-primary"
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        item.current
                          ? "bg-primary/10 text-primary"
                          : "border border-border bg-muted text-muted-foreground"
                      }`}
                    >
                      {item.current ? "In progress" : "Completed"}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-lg font-bold leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="mb-6 mt-1 text-sm text-muted-foreground">{item.institution}</p>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-border/70 pt-5">
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                      {item.period}
                    </span>
                    <span
                      className={`rounded-lg px-3 py-1.5 text-sm font-bold ${
                        item.current ? "text-primary" : "text-foreground"
                      }`}
                    >
                      {item.result}
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
