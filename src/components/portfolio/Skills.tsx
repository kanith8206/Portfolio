"use client";

import { Brain, Code2, Terminal, Users, Wrench, type LucideIcon } from "lucide-react";
import { marqueeSkills, skillCategories, type SkillCategory } from "@/data/skills";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  programming: Terminal,
  web: Code2,
  tools: Wrench,
  soft: Users,
};

export function Skills() {
  return (
    <section id="skills" aria-label="Technical skills" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title={
            <>
              A toolkit for <span className="text-primary">thinking and building.</span>
            </>
          }
          description="An honest snapshot of the languages, frameworks, and tools I work with — no inflated ratings, just real, growing familiarity."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skillCategories.map((category, i) => (
            <Reveal key={category.id} delay={0.07 * i} className="h-full">
              <SkillCard category={category} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 text-center text-xs text-muted-foreground">
            Always learning — this list grows with every project.
          </p>
        </Reveal>
      </div>

      {/* Marquee strip */}
      <Reveal delay={0.1} className="marquee relative mt-16 overflow-hidden border-y border-border bg-white py-5 md:mt-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent"
        />
        <div className="marquee-track flex w-max items-center gap-10 motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center gap-10" aria-hidden={copy === 1}>
              {marqueeSkills.map((skill) => (
                <span
                  key={`${copy}-${skill}`}
                  className="whitespace-nowrap font-display text-2xl font-bold uppercase tracking-wide text-stone-300 transition-colors hover:text-primary md:text-3xl"
                >
                  {skill}
                  <span className="ml-10 text-primary/40">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

function SkillCard({ category }: { category: SkillCategory }) {
  const Icon = CATEGORY_ICONS[category.id] ?? Brain;
  return (
    <article className="group h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.35)]">
      <div className="flex items-center justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary transition-transform group-hover:scale-110">
          <Icon className="h-5 w-5" aria-hidden="true" />
        </span>
        <span
          aria-hidden="true"
          className="font-display text-3xl font-bold text-stone-100 transition-colors group-hover:text-accent"
        >
          {String(skillCategories.indexOf(category) + 1).padStart(2, "0")}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
        {category.title}
      </h3>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {category.description}
      </p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${category.title} skills`}>
        {category.items.map((item) => (
          <li
            key={item}
            className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground/85 transition-colors group-hover:border-primary/25"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}
