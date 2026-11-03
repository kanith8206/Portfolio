"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  index?: number;
}

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const reduce = useReducedMotion();

  return (
    <motion.a
      href={`#/projects/${project.slug}`}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.6, delay: 0.08 * index, ease: [0.22, 1, 0.36, 1] }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_28px_60px_-28px_rgba(124,58,237,0.4)]"
      aria-label={`${project.title} — view project details`}
    >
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
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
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

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-muted px-2.5 py-1 text-[0.7rem] font-medium text-foreground/75"
            >
              {tag}
            </li>
          ))}
          {project.tags.length > 4 && (
            <li className="rounded-full bg-muted px-2.5 py-1 text-[0.7rem] font-medium text-muted-foreground">
              +{project.tags.length - 4}
            </li>
          )}
        </ul>

        <span
          className={cn(
            "mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-primary",
            "transition-transform group-hover:translate-x-1"
          )}
        >
          View Project Details
          <span aria-hidden="true">→</span>
        </span>
      </div>
    </motion.a>
  );
}
