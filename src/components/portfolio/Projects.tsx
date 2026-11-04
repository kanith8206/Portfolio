"use client";

/**
 * Home-page Projects section — a curated grid of project cards.
 *
 * Each card deep-links to the project's dedicated case-study page at
 * #/projects/<slug>, which carries the full explanation: problem, solution,
 * system architecture, tech stack, live demo and GitHub links.
 */

import { ArrowRight, LayoutGrid } from "lucide-react";
import { projects } from "@/data/projects";
import { useRouter } from "@/hooks/use-hash-router";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const { navigate } = useRouter();

  return (
    <section
      id="projects"
      aria-label="Projects"
      className="scroll-mt-24 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Projects"
          title={
            <>
              Selected work,{" "}
              <span className="text-primary">explained in depth.</span>
            </>
          }
          description="Click any project to open its full case study — problem, solution, system architecture, tech stack, plus live demo and GitHub links."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:gap-7">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </div>

        <Reveal delay={0.12}>
          <div className="mt-10 flex flex-col items-center justify-between gap-4 rounded-2xl border border-border bg-card px-6 py-5 sm:flex-row">
            <p className="text-sm text-muted-foreground">
              More case studies are on the way — the archive grows with every
              build.
            </p>
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-primary/30 bg-accent px-5 py-2.5 text-sm font-semibold text-primary transition-all hover:-translate-y-0.5 hover:border-primary/60"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              Browse the full archive
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
