"use client";

/**
 * Problem & Solution — the story spine of the case study.
 * Copy is pulled from the project's single source of truth (src/data/projects.ts)
 * so the grid card and the case study never drift apart.
 */

import {
  ArrowRight,
  CircleAlert,
  Hourglass,
  Info,
  Languages,
  Lightbulb,
  MapPinOff,
  MessageCircleHeart,
  ScanEye,
  ScanFace,
  ShieldCheck,
  WifiOff,
} from "lucide-react";
import { getProject } from "@/data/projects";
import { Reveal } from "../Reveal";
import { WV_DISCLAIMER_SHORT } from "./wv-content";
import { WvSection } from "./WvShared";

const PAIN_POINTS = [
  { icon: MapPinOff, label: "Specialist scarcity & distance" },
  { icon: Languages, label: "Language barriers" },
  { icon: WifiOff, label: "Weak connectivity" },
  { icon: Hourglass, label: "Signals caught too late" },
] as const;

const SOLUTION_PILLARS = [
  {
    icon: ScanFace,
    title: "Vision-based analyses",
    text: "Skin, eye, and diet insights from image recognition and deep learning.",
  },
  {
    icon: MessageCircleHeart,
    title: "Conversational AI",
    text: "Results explained in plain words through a guided wellness chat.",
  },
  {
    icon: ScanEye,
    title: "Explainable outputs",
    text: "Grad-CAM shows what each model saw — transparency by design.",
  },
  {
    icon: ShieldCheck,
    title: "Prevention-first stance",
    text: "Preliminary insights that complement, never replace, professional care.",
  },
] as const;

export function WvStory() {
  const project = getProject("ai-wellnessvision");

  return (
    <WvSection
      id="about"
      eyebrow="The gap we're closing"
      title="Preventive care needed a new bridge."
      intro="AI WellnessVision exists for the moment someone notices something and doesn't know what to do next — before a clinic visit, before a diagnosis, in the language they think in."
    >
      <div className="relative grid gap-6 lg:grid-cols-2 lg:gap-10">
        {/* connector arrow (desktop) */}
        <div
          aria-hidden="true"
          className="absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 lg:block"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-violet-200 bg-white text-violet-600 shadow-[0_14px_30px_-14px_rgba(124,58,237,0.55)]">
            <ArrowRight className="h-5 w-5" />
          </span>
        </div>

        {/* ---------- problem ---------- */}
        <Reveal>
          <article className="flex h-full flex-col rounded-3xl border border-rose-100 bg-gradient-to-br from-rose-50/80 via-white to-white p-6 shadow-[0_24px_50px_-32px_rgba(190,18,60,0.25)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-100 text-rose-600">
                <CircleAlert className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">The problem</h3>
            </div>

            <p className="mt-5 text-[0.95rem] leading-relaxed text-foreground/85">
              {project?.problem ??
                "Preventive healthcare is unevenly accessible — especially where specialists are scarce, languages differ, and internet connectivity is unreliable."}
            </p>

            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2" aria-label="Access barriers">
              {PAIN_POINTS.map(({ icon: Icon, label }) => (
                <li
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl border border-rose-100 bg-white/80 px-3.5 py-2.5 text-[0.8rem] font-medium text-foreground/80"
                >
                  <Icon className="h-4 w-4 shrink-0 text-rose-500" aria-hidden="true" />
                  {label}
                </li>
              ))}
            </ul>

            <p className="mt-auto pt-6 text-sm leading-relaxed text-muted-foreground">
              The result: early, preventable signals go unnoticed until they become
              serious — precisely where help is hardest to reach.
            </p>
          </article>
        </Reveal>

        {/* ---------- solution ---------- */}
        <Reveal delay={0.08}>
          <article className="flex h-full flex-col rounded-3xl border border-violet-200/70 bg-gradient-to-br from-violet-50/90 via-white to-sky-50/60 p-6 shadow-[0_24px_50px_-32px_rgba(124,58,237,0.35)] sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-600 text-white shadow-[0_12px_26px_-12px_rgba(124,58,237,0.7)]">
                <Lightbulb className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="font-display text-xl font-bold text-foreground">
                The WellnessVision approach
              </h3>
            </div>

            <p className="mt-5 text-[0.95rem] leading-relaxed text-foreground/85">
              {project?.solution ??
                "A full-stack platform bringing preliminary AI-driven wellness insights to the user — explained conversationally, in their language, on weak networks."}
            </p>

            <ul className="mt-6 space-y-2.5" aria-label="Solution pillars">
              {SOLUTION_PILLARS.map(({ icon: Icon, title, text }) => (
                <li
                  key={title}
                  className="flex items-start gap-3 rounded-xl border border-violet-100 bg-white/80 px-3.5 py-3"
                >
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[0.83rem] font-semibold text-foreground">{title}</p>
                    <p className="mt-0.5 text-[0.8rem] leading-relaxed text-muted-foreground">
                      {text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </Reveal>
      </div>

      {/* honest positioning note */}
      <Reveal delay={0.14}>
        <p className="mt-8 flex items-start gap-2.5 rounded-2xl border border-border bg-muted/50 px-4 py-3.5 text-xs leading-relaxed text-muted-foreground sm:items-center">
          <Info className="h-4 w-4 shrink-0 text-violet-500" aria-hidden="true" />
          <span>{WV_DISCLAIMER_SHORT}</span>
        </p>
      </Reveal>
    </WvSection>
  );
}
