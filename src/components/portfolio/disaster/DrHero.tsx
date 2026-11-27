"use client";

/**
 * Integrated Disaster Response — hero.
 * Light gradient theme with emergency-warm ambience, category tags, dual CTAs,
 * and the REAL Mission Control screenshot framed in browser chrome. The image
 * is explicitly captioned as an actual application screenshot — it is one.
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ExternalLink,
  Github,
  Network,
  Radar,
  Rss,
  Siren,
  ShieldCheck,
} from "lucide-react";
import { Reveal } from "../Reveal";
import { TechIcon } from "../TechIcon";
import {
  DR_CATEGORIES,
  DR_GITHUB_URL,
  DR_HERO_SHOT,
  DR_HERO_STATS,
  DR_TAGLINE,
} from "./dr-content";
import { smoothScrollTo } from "./DrShared";

const HERO_STACK = ["Java 21", "Spring Boot 3.4", "MySQL 8.0", "Leaflet GIS", "OSRM", "Docker"];

export function DrHero() {
  const reduce = useReducedMotion();

  return (
    <header className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      {/* ---------- ambient backdrop ---------- */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#fdf7f2] to-background" />
        <div className="bg-dot-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(65%_55%_at_50%_30%,black,transparent)]" />
        <div className="animate-float-soft absolute -left-24 -top-24 h-96 w-96 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="animate-float-soft absolute -right-32 top-40 h-[28rem] w-[28rem] rounded-full bg-violet-300/25 blur-3xl [animation-delay:1.4s]" />
        <div className="animate-float-soft absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-rose-300/25 blur-3xl [animation-delay:2.6s]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ---------- copy block ---------- */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 shadow-sm backdrop-blur">
              <Siren className="h-3.5 w-3.5" aria-hidden="true" />
              Case study — Major Project · Emergency response
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Integrated Disaster Reporting{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-500 to-amber-500 bg-clip-text text-transparent">
                &amp; Emergency Response
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {DR_TAGLINE}
            </p>
          </Reveal>

          {/* category tags */}
          <Reveal delay={0.18}>
            <ul
              aria-label="Project categories"
              className="mt-7 flex flex-wrap items-center justify-center gap-2"
            >
              {DR_CATEGORIES.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm backdrop-blur"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-500 to-amber-400"
                  />
                  {tag}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* CTAs */}
          <Reveal delay={0.24}>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => smoothScrollTo("features")}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_14px_34px_-14px_rgba(124,58,237,0.65)] transition-all hover:-translate-y-0.5 hover:bg-violet-700"
              >
                Explore Features
                <ArrowDown
                  className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </button>
              <button
                type="button"
                onClick={() => smoothScrollTo("architecture")}
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-6 py-3 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700"
              >
                <Network className="h-4 w-4 text-violet-600" aria-hidden="true" />
                View Architecture
              </button>
              <a
                href={DR_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-6 py-3 text-sm font-semibold text-foreground shadow-sm backdrop-blur transition-all hover:-translate-y-0.5 hover:border-violet-300 hover:text-violet-700"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View on GitHub
                <ExternalLink
                  className="h-3 w-3 opacity-60 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Reveal>

          {/* quick stats */}
          <Reveal delay={0.3}>
            <dl className="mx-auto mt-10 grid max-w-lg grid-cols-3 divide-x divide-border overflow-hidden rounded-2xl border border-border bg-white/80 shadow-sm backdrop-blur">
              {DR_HERO_STATS.map((stat) => (
                <div key={stat.label} className="px-3 py-4 text-center">
                  <dt className="order-2 mt-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd
                    aria-label={stat.label}
                    className="order-1 bg-gradient-to-r from-violet-600 to-amber-500 bg-clip-text font-display text-2xl font-bold text-transparent"
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          {/* mini stack strip */}
          <Reveal delay={0.34}>
            <ul
              aria-label="Core technologies"
              className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
            >
              {HERO_STACK.map((tech) => (
                <li
                  key={tech}
                  className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground"
                >
                  <TechIcon name={tech} className="h-4 w-4" />
                  {tech}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* ---------- real dashboard screenshot ---------- */}
        <Reveal delay={0.2} y={36} className="relative mt-14 md:mt-20">
          {/* floating satellite chips (desktop only) */}
          <div
            aria-hidden="true"
            className="animate-float-soft absolute -right-8 -top-6 z-10 hidden lg:flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-white px-4 py-2 text-xs font-semibold text-amber-700 shadow-[0_14px_30px_-16px_rgba(217,119,6,0.5)]">
              <Rss className="h-4 w-4" />
              NDMA SACHET · live CAP feed
            </span>
          </div>
          <div
            aria-hidden="true"
            className="animate-float-soft absolute -left-12 bottom-14 z-10 hidden lg:flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold text-violet-700 shadow-[0_14px_30px_-16px_rgba(124,58,237,0.5)] [animation-delay:1.6s]">
              <Radar className="h-4 w-4" />
              GPS telemetry · OSRM routing
            </span>
          </div>
          <div
            aria-hidden="true"
            className="animate-float-soft absolute -left-10 -top-8 z-10 hidden xl:flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-white px-4 py-2 text-xs font-semibold text-rose-700 shadow-[0_14px_30px_-16px_rgba(225,29,72,0.45)] [animation-delay:2.8s]">
              <ShieldCheck className="h-4 w-4" />
              JWT + step-up 2FA
            </span>
          </div>

          {/* glow behind the frame */}
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-8 -z-10 h-full rounded-[2.5rem] bg-gradient-to-r from-amber-400/20 via-violet-300/20 to-rose-400/20 blur-2xl"
          />

          <figure className="mx-auto max-w-4xl">
            <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_44px_90px_-42px_rgba(76,29,149,0.4)]">
              {/* browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-border bg-background/90 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
                <span className="mx-auto rounded-full border border-border bg-white px-4 py-1 text-[0.66rem] font-medium text-muted-foreground">
                  Disaster Response Mission Control · Admin Command Center
                </span>
                <span className="w-12" aria-hidden="true" />
              </div>

              <img
                src={DR_HERO_SHOT.src}
                alt={DR_HERO_SHOT.alt}
                loading="eager"
                decoding="async"
                className="aspect-[16/10] w-full object-cover object-top"
              />
            </div>

            <figcaption className="mt-4 text-center text-xs text-muted-foreground">
              {DR_HERO_SHOT.caption}
            </figcaption>
          </figure>
        </Reveal>
      </div>

      {/* subtle animated siren pulse line under the hero (motion-safe only) */}
      {!reduce && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden">
          <motion.span
            className="absolute h-px w-40 bg-gradient-to-r from-transparent via-violet-500 to-transparent"
            animate={{ left: ["-10%", "110%"] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      )}
    </header>
  );
}
