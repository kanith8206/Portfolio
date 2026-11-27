"use client";

/**
 * Overview + Problem/Solution.
 *
 * Overview explains the three coordinated tiers; the problem section pairs the
 * traditional bottlenecks (documented in the repository README) against the
 * platform's real-time responses — same story, recruiter-friendly framing.
 */

import { AlertTriangle, ShieldCheck, Workflow } from "lucide-react";
import { getProject } from "@/data/projects";
import { Reveal } from "../Reveal";
import { DR_PERSONAS, DR_PROBLEMS, DR_SOLUTIONS } from "./dr-content";
import { DrSection } from "./DrShared";

export function DrStory() {
  const project = getProject("integrated-disaster-response");

  return (
    <>
      {/* ================= OVERVIEW ================= */}
      <DrSection
        id="overview"
        eyebrow="The big picture"
        title="One platform for the whole emergency chain."
        intro={project?.overview}
      >
        <Reveal delay={0.08}>
          <div
            className="flex items-center gap-3 rounded-2xl border border-violet-200/70 bg-accent/70 px-5 py-4"
            role="note"
          >
            <Workflow className="h-5 w-5 shrink-0 text-violet-700" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-foreground/85">
              Three coordinated roles share one loop: citizens raise geotagged reports,
              responders run live-tracked rescue missions, and administrators orchestrate
              dispatch and official broadcasts from a mission-control dashboard.
            </p>
          </div>
        </Reveal>

        {/* persona cards */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {DR_PERSONAS.map((persona, i) => (
            <Reveal key={persona.role} delay={0.06 * i} y={26}>
              <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.4)]">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${persona.iconWrap} transition-transform group-hover:scale-110`}
                  >
                    <persona.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <code className="rounded-md border border-border bg-muted px-2 py-1 text-[0.62rem] font-semibold tracking-wide text-muted-foreground">
                    {persona.code}
                  </code>
                </div>
                <h3 className="mt-4 font-display text-sm font-bold text-foreground">
                  {persona.role}
                </h3>
                <ul className="mt-3 flex-1 space-y-2" aria-label={`${persona.role} capabilities`}>
                  {persona.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-[0.8rem] leading-relaxed text-foreground/75"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-[0.45rem] h-1 w-1 shrink-0 rounded-full bg-violet-400"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </DrSection>

      {/* ================= PROBLEM & SOLUTION ================= */}
      <DrSection
        id="problem"
        eyebrow="Why it exists"
        title="Traditional reporting breaks at every link."
        intro="Each failure below is documented in the project's own problem analysis — the platform answers every one with a specific mechanism rather than a general promise."
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {/* bottlenecks */}
          <Reveal>
            <div className="h-full rounded-3xl border border-rose-200/70 bg-gradient-to-b from-rose-50/60 to-white p-6 sm:p-7">
              <h3 className="flex items-center gap-2.5 font-display text-base font-bold text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-100 text-rose-700">
                  <AlertTriangle className="h-4 w-4" aria-hidden="true" />
                </span>
                Traditional bottlenecks
              </h3>
              <ul className="mt-5 space-y-4">
                {DR_PROBLEMS.map((item) => (
                  <li key={item.title} className="border-l-2 border-rose-300 pl-4">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* real-time responses */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-emerald-200/70 bg-gradient-to-b from-emerald-50/60 to-white p-6 sm:p-7">
              <h3 className="flex items-center gap-2.5 font-display text-base font-bold text-foreground">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-600 text-white">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                The real-time response
              </h3>
              <ul className="mt-5 space-y-4">
                {DR_SOLUTIONS.map((item) => (
                  <li key={item.title} className="border-l-2 border-emerald-400 pl-4">
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1 text-[0.85rem] leading-relaxed text-muted-foreground">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </DrSection>
    </>
  );
}
