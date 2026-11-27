"use client";

/**
 * Technology stack + System architecture.
 *
 * Stack: the twelve technologies grouped into five categories, each rendered
 * with its official brand glyph (TechIcon).
 * Architecture: a four-band layered visualization — Client tier → Security
 * gateway → Core services → Data & external feeds — with animated connectors,
 * followed by the numbered end-to-end request flow.
 */

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { getProject } from "@/data/projects";
import { Reveal } from "../Reveal";
import { TechIcon } from "../TechIcon";
import { DR_TECH } from "./dr-content";
import { DrSection } from "./DrShared";

/* ------------------------------------------------------------------ */
/* Tech stack                                                          */
/* ------------------------------------------------------------------ */

export function DrStack() {
  return (
    <DrSection
      id="stack"
      eyebrow="Built with"
      title="The technology stack."
      intro="An enterprise-grade core chosen for reliability under pressure: an LTS Java runtime, a battle-tested security chain, a hardened relational store, and GIS services purpose-built for routing."
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {DR_TECH.map((category, i) => (
          <Reveal key={category.name} delay={0.06 * i} y={26}>
            <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.4)]">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-amber-500 text-white shadow-[0_10px_22px_-10px_rgba(124,58,237,0.7)]">
                  <category.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-sm font-bold text-foreground">
                    {category.name}
                  </h3>
                  <p className="text-[0.66rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                    {category.role}
                  </p>
                </div>
              </div>

              <ul className="mt-4 flex-1 space-y-2" aria-label={`${category.name} technologies`}>
                {category.items.map((item) => (
                  <li
                    key={item.name}
                    className="group/item flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5 transition-colors hover:border-violet-200 hover:bg-violet-50/50"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform group-hover/item:scale-110">
                      <TechIcon name={item.name} className="h-4.5 w-4.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-[0.82rem] font-semibold text-foreground">
                        {item.name}
                      </p>
                      <p className="truncate text-[0.7rem] text-muted-foreground">{item.note}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </DrSection>
  );
}

/* ------------------------------------------------------------------ */
/* Architecture — four-band layered visualization                      */
/* ------------------------------------------------------------------ */

interface BandNode {
  title: string;
  note: string;
}

interface Band {
  id: string;
  label: string;
  role: string;
  /** Tailwind classes for the band accent chip */
  chip: string;
  nodes: BandNode[];
}

const BANDS: Band[] = [
  {
    id: "client",
    label: "Client tier — PWA / Web",
    role: "HTTPS · REST",
    chip: "border-sky-200 bg-sky-100 text-sky-700",
    nodes: [
      { title: "Citizen Portal", note: "SOS & reporting" },
      { title: "Responder Console", note: "Live GPS telemetry" },
      { title: "Admin Command Center", note: "Central radar & 2FA" },
    ],
  },
  {
    id: "security",
    label: "Security & API gateway",
    role: "Every request passes through first",
    chip: "border-rose-200 bg-rose-100 text-rose-700",
    nodes: [
      { title: "Spring Security filter chain", note: "CORS & stateless sessions" },
      { title: "JWT sessions", note: "HMAC-SHA-256 signed tokens" },
      { title: "Step-up 2FA PIN", note: "6-digit admin authorisation" },
    ],
  },
  {
    id: "services",
    label: "Core services — Spring Boot 3.4 · Java 21",
    role: "Business logic & orchestration",
    chip: "border-violet-200 bg-violet-100 text-violet-700",
    nodes: [
      { title: "CitizenReportService", note: "Incidents + 150 m spatial dedup" },
      { title: "ResponderTrackingService", note: "Live telemetry + OSRM router" },
      { title: "SmartAssignmentService", note: "Proximity dispatch engine" },
      { title: "NdmaSyncService", note: "Scheduled CAP v1.2 cron ingestion" },
    ],
  },
  {
    id: "data",
    label: "Data & external feeds",
    role: "Persistence + live outside world",
    chip: "border-amber-200 bg-amber-100 text-amber-700",
    nodes: [
      { title: "MySQL 8.0", note: "HikariCP connection pool" },
      { title: "NDMA SACHET RSS", note: "Official CAP alert feed" },
      { title: "OSRM engine", note: "Road-network routing service" },
    ],
  },
];

export function DrArchitecture() {
  const project = getProject("integrated-disaster-response");
  const flow = project?.architecture?.flow ?? [];
  const reduce = useReducedMotion();

  return (
    <DrSection
      id="architecture"
      eyebrow="Under the hood"
      title="From a citizen's tap to the field unit's route."
      intro="Four coordinated tiers. No request reaches the business logic without passing the security gateway, and no responder navigates without live telemetry and OSRM routing."
    >
      <div className="bg-dot-grid rounded-3xl border border-border bg-muted/40 p-4 sm:p-7">
        <div
          role="list"
          aria-label="Disaster response system architecture, top to bottom"
          className="mx-auto flex max-w-4xl flex-col"
        >
          {BANDS.map((band, i) => (
            <div key={band.id} role="listitem" className="flex flex-col">
              {/* band */}
              <Reveal delay={0.05 * i} y={22}>
                <div className="rounded-2xl border border-border bg-card p-4 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.4)] sm:p-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className={`rounded-full border px-3 py-1 text-[0.62rem] font-bold uppercase tracking-[0.14em] ${band.chip}`}
                    >
                      {band.label}
                    </span>
                    <span className="text-[0.66rem] font-medium text-muted-foreground">
                      {band.role}
                    </span>
                  </div>

                  <div
                    className={`mt-4 grid gap-2.5 ${
                      band.nodes.length === 1
                        ? "grid-cols-1"
                        : band.nodes.length === 3
                          ? "grid-cols-1 sm:grid-cols-3"
                          : "grid-cols-1 sm:grid-cols-2"
                    }`}
                  >
                    {band.nodes.map((node) => (
                      <div
                        key={node.title}
                        className="rounded-xl border border-border bg-background px-3.5 py-3 transition-colors hover:border-violet-200"
                      >
                        <p className="text-[0.8rem] font-semibold leading-snug text-foreground">
                          {node.title}
                        </p>
                        <p className="mt-0.5 text-[0.68rem] leading-relaxed text-muted-foreground">
                          {node.note}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* connector to the next band */}
              {i < BANDS.length - 1 && (
                <div
                  aria-hidden="true"
                  className="relative flex h-12 items-center justify-center"
                >
                  <span className="absolute top-0 h-full w-px border-l border-dashed border-violet-300" />
                  {!reduce && (
                    <motion.span
                      className="absolute h-2 w-2 rounded-full bg-violet-500 shadow-[0_0_10px_2px_rgba(124,58,237,0.45)]"
                      animate={{ top: ["12%", "82%"], opacity: [0, 1, 1, 0] }}
                      transition={{
                        duration: 1.6,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: 0.35 * i,
                      }}
                    />
                  )}
                  <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-violet-200 bg-white text-violet-600 shadow-sm">
                    <ArrowDown className="h-3.5 w-3.5" />
                  </span>
                </div>
              )}
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-[0.7rem] text-muted-foreground">
          High-level architecture — external feeds are ingested defensively with timeouts
          and duplicate suppression so they can never stall the application.
        </p>
      </div>

      {/* ---------- end-to-end flow ---------- */}
      {flow.length > 0 && (
        <Reveal delay={0.1}>
          <h3 className="mt-10 font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
            How an emergency flows
          </h3>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="End-to-end emergency flow">
            {flow.map((step, i) => (
              <li
                key={step}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-violet-200"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-amber-500 text-[0.7rem] font-bold text-white shadow-[0_8px_16px_-8px_rgba(124,58,237,0.7)]"
                >
                  {i + 1}
                </span>
                <span className="text-[0.85rem] leading-relaxed text-foreground/85">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      )}
    </DrSection>
  );
}
