"use client";

/**
 * Data-driven system architecture visual for the project detail template.
 *
 * Renders:
 *  1. A plain-language summary of how the system is structured.
 *  2. A top-to-bottom layer stack (client → application → data) with
 *     connector arrows between layers.
 *  3. A numbered end-to-end interaction flow rail.
 *
 * Everything is driven by `project.architecture` in src/data/projects.ts —
 * adding a new project's architecture automatically renders a new diagram.
 */

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import type { ProjectArchitecture } from "@/data/projects";
import { Reveal } from "./Reveal";

export function ArchitectureDiagram({
  architecture,
}: {
  architecture: ProjectArchitecture;
}) {
  return (
    <div>
      <p className="text-[0.95rem] leading-relaxed text-foreground/85">
        {architecture.summary}
      </p>

      {/* ---------- Layer stack ---------- */}
      <div className="bg-dot-grid mt-7 rounded-2xl border border-border bg-muted/40 p-4 sm:p-7">
        <ol aria-label="Architecture layers" className="mx-auto max-w-2xl">
          {architecture.layers.map((layer, i) => (
            <li key={layer.name}>
              <Reveal delay={0.06 * i}>
                <div className="rounded-xl border border-border bg-card p-4 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.35)] sm:p-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="font-display text-sm font-bold text-foreground">
                      <span
                        aria-hidden="true"
                        className="mr-2 font-sans text-[0.68rem] font-bold tracking-[0.18em] text-primary"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {layer.name}
                    </h4>
                    <span className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                      {layer.role}
                    </span>
                  </div>
                  <ul
                    className="mt-3 flex flex-wrap gap-2"
                    aria-label={`${layer.name} components`}
                  >
                    {layer.nodes.map((node) => (
                      <li
                        key={node}
                        className="rounded-lg border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground/85"
                      >
                        {node}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {/* Connector between layers */}
              {i < architecture.layers.length - 1 && (
                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-primary/25 bg-accent text-primary">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                </div>
              )}
            </li>
          ))}
        </ol>
        <p className="mt-4 text-center text-[0.7rem] text-muted-foreground">
          High-level architecture — each layer communicates with its neighbours.
        </p>
      </div>

      {/* ---------- Interaction flow ---------- */}
      <h4 className="mt-8 font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
        How an interaction flows
      </h4>
      <ol className="relative mt-4 ml-3 space-y-4 border-l-2 border-dashed border-primary/30 pl-7">
        {architecture.flow.map((step, i) => (
          <motion.li
            key={step}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: i * 0.05 }}
            className="relative text-sm leading-relaxed text-foreground/85"
          >
            <span
              aria-hidden="true"
              className="absolute top-0.5 -left-[40px] flex h-6 w-6 items-center justify-center rounded-full bg-primary text-[0.65rem] font-bold text-primary-foreground shadow-[0_6px_14px_-6px_rgba(124,58,237,0.6)]"
            >
              {i + 1}
            </span>
            {step}
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
