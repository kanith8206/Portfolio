"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FolderPlus } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  projectCategories,
  projects,
  type ProjectCategory,
} from "@/data/projects";
import { useReducedMotion } from "framer-motion";
import { ProjectCard } from "../ProjectCard";
import { Reveal } from "../Reveal";

export function ProjectsView() {
  const [filter, setFilter] = useState<ProjectCategory>("All");
  const reduce = useReducedMotion();

  useEffect(() => {
    document.title = "Projects — Kishore Kanitkan";
    return () => {
      document.title = "M. Kishore Kanitkan — AI & Full-Stack Developer";
    };
  }, []);

  const filtered = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  const counts = useMemo(() => {
    const map = new Map<ProjectCategory, number>([["All", projects.length]]);
    for (const cat of projectCategories) {
      if (cat === "All") continue;
      map.set(cat, projects.filter((p) => p.category === cat).length);
    }
    return map;
  }, []);

  return (
    <div className="bg-dot-grid min-h-screen pb-24 pt-32 md:pt-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-primary/60" aria-hidden="true" />
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              Projects
            </span>
          </div>
          <h1 className="mt-4 max-w-2xl font-display text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl">
            Things I&apos;ve <span className="text-primary">designed &amp; built.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Each project opens in its own dedicated page — with the problem, the solution,
            the stack, and what I learned along the way.
          </p>
        </Reveal>

        {/* Filters */}
        <Reveal delay={0.08}>
          <div
            role="group"
            aria-label="Filter projects by category"
            className="mt-10 flex flex-wrap items-center gap-2"
          >
            {projectCategories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  aria-pressed={active}
                  className={`relative rounded-full px-4.5 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-primary"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                  {cat}
                  <span
                    className={`ml-1.5 text-xs ${active ? "text-primary-foreground/80" : "text-muted-foreground/60"}`}
                  >
                    {counts.get(cat) ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:gap-7">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <motion.div
                key={project.slug}
                layout
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
              >
                <ProjectCard project={project} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Coming soon tile */}
        <Reveal delay={0.15}>
          <div className="mt-8 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/50 p-10 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-accent text-primary">
              <FolderPlus className="h-5.5 w-5.5" aria-hidden="true" />
            </span>
            <p className="mt-4 font-display text-base font-semibold text-foreground">
              More projects in the works
            </p>
            <p className="mt-1 max-w-sm text-sm text-muted-foreground">
              New case studies are added here as they&apos;re completed — this page is built to grow.
            </p>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
