"use client";

/**
 * AI WellnessVision — premium case-study view.
 *
 * Rendered at #/projects/ai-wellnessvision (routed in PortfolioApp.tsx).
 * Composes the hero, story, features, architecture, stack, metrics, gallery,
 * challenges, roadmap and the project footer CTA. A sticky section rail keeps
 * the page navigable on desktop, mirroring the portfolio's detail template.
 */

import { ArrowLeft, ArrowRight, ExternalLink, FileText, Flag, Github, LayoutGrid, Link2, Sparkles } from "lucide-react";
import { useEffect } from "react";
import { useActiveSection, useRouter } from "@/hooks/use-hash-router";
import { Reveal } from "../Reveal";
import { WvFeatures } from "./WvFeatures";
import { WvHero } from "./WvHero";
import { WvResults } from "./WvResults";
import { WvStory } from "./WvStory";
import { WvTech } from "./WvTech";
import {
  WV_CHALLENGES,
  WV_CTA,
  WV_INNOVATIONS,
  WV_NAME,
  WV_ROADMAP,
} from "./wv-content";
import { WvDisabledLink, WvSection, smoothScrollTo } from "./WvShared";

const SECTION_IDS = ["about", "features", "architecture", "stack", "performance", "gallery", "challenges", "roadmap"];

const SECTION_LABELS: Record<string, string> = {
  about: "Problem & solution",
  features: "Features",
  architecture: "Architecture",
  stack: "Tech stack",
  performance: "Performance",
  gallery: "Screenshots",
  challenges: "Challenges",
  roadmap: "Future scope",
};

export function WellnessVisionView() {
  const { navigate } = useRouter();
  const active = useActiveSection(SECTION_IDS, true);

  useEffect(() => {
    document.title = `${WV_NAME} — Case Study`;
    return () => {
      document.title = "M. Kishore Kanitkan — AI & Full-Stack Developer";
    };
  }, []);

  return (
    <div className="min-h-screen pb-20">
      <WvHero />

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
            <WvStory />
            <WvFeatures />
            <WvTech />
            <WvResults />
            <WvChallenges />
            <WvRoadmap />
            <WvFooterCta />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- challenges & innovation ---------- */

function WvChallenges() {
  return (
    <WvSection
      id="challenges"
      eyebrow="What made it hard"
      title="Challenges & innovation."
      intro="Combining image recognition with conversational AI is as much a design problem as a modelling one — the interesting work lives between the two."
    >
      <div className="grid gap-5 lg:grid-cols-2">
        {/* challenges */}
        <Reveal>
          <div className="h-full rounded-3xl border border-amber-200/70 bg-gradient-to-b from-amber-50/60 to-white p-6 sm:p-7">
            <h3 className="flex items-center gap-2.5 font-display text-base font-bold text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-100 text-amber-700">
                <Flag className="h-4 w-4" aria-hidden="true" />
              </span>
              Technical challenges
            </h3>
            <ul className="mt-5 space-y-4">
              {WV_CHALLENGES.map((item) => (
                <li key={item.title} className="border-l-2 border-amber-300 pl-4">
                  <p className="text-sm font-semibold text-foreground">{item.title}</p>
                  <p className="mt-1 text-[0.85rem] leading-relaxed text-muted-foreground">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* innovations */}
        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-violet-200/70 bg-gradient-to-b from-violet-50/80 to-white p-6 sm:p-7">
            <h3 className="flex items-center gap-2.5 font-display text-base font-bold text-foreground">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </span>
              Where it innovates
            </h3>
            <ul className="mt-5 space-y-4">
              {WV_INNOVATIONS.map((item) => (
                <li key={item.title} className="border-l-2 border-violet-400 pl-4">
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
    </WvSection>
  );
}

/* ---------- future scope ---------- */

function WvRoadmap() {
  return (
    <WvSection
      id="roadmap"
      eyebrow="What's next"
      title="Future scope."
      intro="The platform is built to grow — each planned direction extends the same inclusive preventive-care loop."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {WV_ROADMAP.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={0.06 * i} y={26}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.4)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-[0_10px_22px_-10px_rgba(124,58,237,0.7)] transition-transform group-hover:scale-110">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-sm font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-muted-foreground">
                {text}
              </p>
              <span className="mt-4 inline-flex w-fit items-center rounded-full border border-border bg-muted px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                Planned direction
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </WvSection>
  );
}

/* ---------- project footer CTA ---------- */

function WvFooterCta() {
  const { navigate } = useRouter();

  return (
    <section aria-label="Project links and navigation" className="scroll-mt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-sky-500 p-7 text-white shadow-[0_36px_70px_-34px_rgba(91,33,182,0.7)] sm:p-10">
          {/* decorative orbs */}
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-cyan-300/20 blur-2xl" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              {WV_NAME}
            </p>
            <h2 className="mt-3 max-w-xl font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
              {WV_CTA.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">{WV_CTA.text}</p>

            {/* link placeholders — honest until real URLs exist */}
            <div className="mt-7 flex flex-wrap gap-3">
              <WvDisabledLink icon={Github} label="GitHub repository" />
              <WvDisabledLink icon={Link2} label="Live demo" />
              <WvDisabledLink icon={FileText} label="Research paper" />
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[0.72rem] text-white/60">
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              Placeholders render as disabled on purpose — links are added only when they are real.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/20 pt-7">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to portfolio
              </button>
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                Browse all projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
