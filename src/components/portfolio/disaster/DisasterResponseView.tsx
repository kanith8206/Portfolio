"use client";

/**
 * Integrated Disaster Reporting & Emergency Response System — premium case-study view.
 *
 * Rendered at #/projects/integrated-disaster-response (routed in PortfolioApp.tsx).
 * Composes the hero, overview & problem story, features, stack, architecture,
 * contribution, gallery, impact, roadmap and the project footer CTA. A sticky
 * section rail keeps the page navigable on desktop, mirroring the wellness
 * case-study layout so both flagship pages feel like one portfolio.
 */

import { ArrowLeft, ArrowRight, LayoutGrid } from "lucide-react";
import { useEffect } from "react";
import { getNextProject, getProject } from "@/data/projects";
import { useActiveSection, useRouter } from "@/hooks/use-hash-router";
import { Reveal } from "../Reveal";
import { DR_NAME, DR_SHORT } from "./dr-content";
import { DrArchitecture, DrStack } from "./DrTech";
import { DrContribution, DrFooterCta, DrGallery, DrImpact, DrRoadmap } from "./DrExtras";
import { DrFeatures } from "./DrFeatures";
import { DrHero } from "./DrHero";
import { DrStory } from "./DrStory";
import { smoothScrollTo } from "./DrShared";

const SECTION_IDS = [
  "overview",
  "problem",
  "features",
  "stack",
  "architecture",
  "contribution",
  "gallery",
  "impact",
  "roadmap",
] as const;

const SECTION_LABELS: Record<string, string> = {
  overview: "Overview",
  problem: "Problem & solution",
  features: "Key features",
  stack: "Tech stack",
  architecture: "Architecture",
  contribution: "My contribution",
  gallery: "Screenshots",
  impact: "Impact",
  roadmap: "Future scope",
};

export function DisasterResponseView() {
  const { navigate } = useRouter();
  const active = useActiveSection(SECTION_IDS, true);
  const project = getProject("integrated-disaster-response");
  const next = getNextProject("integrated-disaster-response");

  useEffect(() => {
    document.title = `${DR_SHORT} — Case Study`;
    return () => {
      document.title = "M. Kishore Kanitkan — AI & Full-Stack Developer";
    };
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <DrHero />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ---------- back navigation ---------- */}
        <Reveal>
          <div className="flex flex-wrap items-center gap-3 border-b border-border pb-6">
            <button
              type="button"
              onClick={() => navigate("/projects")}
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
              All projects
            </button>
            <span aria-hidden="true" className="text-border">/</span>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
              Portfolio home
            </button>
          </div>
        </Reveal>

        {/* ---------- sticky rail + sections ---------- */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[210px_1fr] lg:gap-14">
          <nav
            aria-label="On this page"
            className="hidden self-start lg:sticky lg:top-28 lg:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              On this page
            </p>
            <ul className="mt-4 space-y-1">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => smoothScrollTo(id)}
                    aria-current={active === id ? "true" : undefined}
                    className={`block w-full rounded-lg px-3 py-1.5 text-left text-[0.82rem] transition-colors ${
                      active === id
                        ? "bg-accent font-semibold text-accent-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {SECTION_LABELS[id]}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-16 md:space-y-20">
            <DrStory />
            <DrFeatures />
            <DrStack />
            <DrArchitecture />
            <DrContribution />
            <DrGallery />
            <DrImpact />
            <DrRoadmap />
            <DrFooterCta />

            {/* ---------- next case study ---------- */}
            {next && (
              <Reveal>
                <a
                  href={`#/projects/${next.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-gradient-to-r from-accent via-white to-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.45)] sm:p-7"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      Next project
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-foreground group-hover:text-primary sm:text-xl">
                      {next.title}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1.5">
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            )}

            <p className="text-center text-[0.7rem] text-muted-foreground">
              {DR_NAME} — case-study content compiled from the project&apos;s public
              repository documentation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
