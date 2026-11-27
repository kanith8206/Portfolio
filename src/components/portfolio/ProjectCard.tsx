"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { TechIcon } from "./TechIcon";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

/**
 * Project card for the home + archive grids.
 *
 * Structure note: the whole card is clickable via an inset overlay link, while
 * the GitHub button (when the project has a real repository) sits above it as
 * its own anchor — no nested interactive elements, keyboard friendly.
 */
export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const reduce = useReducedMotion();
  const stackPreview = project.stack.slice(0, 4);
  const stackOverflow = project.stack.length - stackPreview.length;

  return (
    <motion.article
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_28px_60px_-28px_rgba(124,58,237,0.4)]"
    >
      {/* Whole-card link (sits under the GitHub button in stacking order) */}
      <a
        href={`#/projects/${project.slug}`}
        aria-label={`${project.title} — view project details`}
        className="absolute inset-0 z-10 rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
      />

      {/* Thumbnail */}
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        <img
          src={project.thumbnail}
          alt={project.thumbnailAlt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-stone-900/10 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
        />
        <span className="absolute left-4 top-4 rounded-full border border-white/40 bg-white/85 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-foreground backdrop-blur">
          {project.category}
        </span>
        {project.badge && (
          <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-amber-300/70 bg-gradient-to-r from-amber-400 to-amber-500 px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em] text-amber-950 shadow-[0_8px_18px_-8px_rgba(245,158,11,0.7)] backdrop-blur">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-amber-950/70"
            />
            {project.badge}
          </span>
        )}
      </div>

      {/* Body */}
      <div className="relative z-0 flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
            {project.title}
          </h3>
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
          </span>
        </div>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.shortDescription}
        </p>

        {/* Technology stack with brand icons */}
        <ul className="mt-4 flex flex-wrap items-center gap-1.5" aria-label="Technology stack">
          {stackPreview.map((tech) => (
            <li
              key={tech}
              className="flex items-center gap-1.5 rounded-full border border-border bg-muted/60 px-2.5 py-1 text-[0.7rem] font-medium text-foreground/75"
            >
              <TechIcon name={tech} className="h-3.5 w-3.5" />
              {tech}
            </li>
          ))}
          {stackOverflow > 0 && (
            <li className="rounded-full bg-muted px-2.5 py-1 text-[0.7rem] font-medium text-muted-foreground">
              +{stackOverflow}
            </li>
          )}
        </ul>

        {/* Footer: view details + honest GitHub link */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-5">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 text-sm font-semibold text-primary",
              "transition-transform group-hover:translate-x-1"
            )}
          >
            View Project Details
            <span aria-hidden="true">→</span>
          </span>
          {project.links.github && (
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} — GitHub repository (opens in a new tab)`}
              className="relative z-20 inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3.5 py-1.5 text-xs font-semibold text-foreground transition-all hover:border-primary/50 hover:bg-accent hover:text-primary"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
