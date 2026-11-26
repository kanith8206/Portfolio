"use client";

/**
 * AI WellnessVision — hero.
 * Gradient light theme, floating orbs, category tags, dual CTAs and an
 * illustrative dashboard mockup. The mockup is explicitly captioned as an
 * interface mockup — it never poses as a real product screenshot.
 */

import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  ArrowDown,
  Eye,
  Languages,
  MessageCircleHeart,
  Network,
  Salad,
  ScanEye,
  ScanFace,
  Smile,
  Sparkles,
} from "lucide-react";
import { Reveal } from "../Reveal";
import { WV_CATEGORIES, WV_HERO_STATS, WV_NAME, WV_TAGLINE } from "./wv-content";
import { smoothScrollTo } from "./WvShared";

export function WvHero() {
  const reduce = useReducedMotion();

  return (
    <header className="relative overflow-hidden pb-16 pt-28 md:pb-24 md:pt-36">
      {/* ---------- ambient backdrop ---------- */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-[#f7f6fd] to-background" />
        <div className="bg-dot-grid absolute inset-0 opacity-70 [mask-image:radial-gradient(65%_55%_at_50%_30%,black,transparent)]" />
        <div className="animate-float-soft absolute -left-24 -top-24 h-96 w-96 rounded-full bg-violet-300/30 blur-3xl" />
        <div className="animate-float-soft absolute -right-32 top-40 h-[28rem] w-[28rem] rounded-full bg-sky-300/25 blur-3xl [animation-delay:1.4s]" />
        <div className="animate-float-soft absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-cyan-200/30 blur-3xl [animation-delay:2.6s]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ---------- copy block ---------- */}
        <div className="mx-auto max-w-3xl text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-violet-700 shadow-sm backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Case study — AI × Preventive healthcare
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-foreground text-balance sm:text-6xl lg:text-7xl">
              AI{" "}
              <span className="bg-gradient-to-r from-violet-600 via-purple-500 to-sky-500 bg-clip-text text-transparent">
                WellnessVision
              </span>
            </h1>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {WV_TAGLINE}
            </p>
          </Reveal>

          {/* category tags */}
          <Reveal delay={0.18}>
            <ul
              aria-label="Project categories"
              className="mt-7 flex flex-wrap items-center justify-center gap-2"
            >
              {WV_CATEGORIES.map((tag) => (
                <li
                  key={tag}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white/80 px-4 py-1.5 text-xs font-semibold text-foreground/80 shadow-sm backdrop-blur"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-500 to-sky-400"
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
            </div>
          </Reveal>

          {/* quick stats */}
          <Reveal delay={0.3}>
            <dl className="mx-auto mt-10 grid max-w-lg grid-cols-3 divide-x divide-border overflow-hidden rounded-2xl border border-border bg-white/80 shadow-sm backdrop-blur">
              {WV_HERO_STATS.map((stat) => (
                <div key={stat.label} className="px-3 py-4 text-center">
                  <dt className="order-2 mt-1 text-[0.62rem] font-medium uppercase tracking-[0.14em] text-muted-foreground">
                    {stat.label}
                  </dt>
                  <dd
                    aria-label={stat.label}
                    className="order-1 bg-gradient-to-r from-violet-600 to-sky-500 bg-clip-text font-display text-2xl font-bold text-transparent"
                  >
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        {/* ---------- dashboard mockup ---------- */}
        <Reveal delay={0.2} y={36} className="relative mt-14 md:mt-20">
          {/* floating satellite chips (desktop only) */}
          <div
            aria-hidden="true"
            className="animate-float-soft absolute -right-10 -top-6 z-10 hidden lg:flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-xs font-semibold text-violet-700 shadow-[0_14px_30px_-16px_rgba(124,58,237,0.5)]">
              <ScanEye className="h-4 w-4" />
              Grad-CAM explainability
            </span>
          </div>
          <div
            aria-hidden="true"
            className="animate-float-soft absolute -left-12 bottom-14 z-10 hidden lg:flex"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white px-4 py-2 text-xs font-semibold text-sky-700 shadow-[0_14px_30px_-16px_rgba(2,132,199,0.5)] [animation-delay:1.6s]">
              <Languages className="h-4 w-4" />
              6 languages · offline-friendly
            </span>
          </div>

          {/* glow behind the mockup */}
          <div
            aria-hidden="true"
            className="absolute inset-x-8 top-8 -z-10 h-full rounded-[2.5rem] bg-gradient-to-r from-violet-400/25 via-purple-300/20 to-sky-400/25 blur-2xl"
          />

          <figure className="mx-auto max-w-4xl">
            <div
              role="img"
              aria-label="Illustrative interface mockup of the AI WellnessVision dashboard showing analysis tiles, a Grad-CAM vision scan panel, and a multilingual chat with the AI assistant"
              className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_44px_90px_-42px_rgba(76,29,149,0.4)]"
            >
              {/* browser chrome */}
              <div className="flex items-center gap-1.5 border-b border-border bg-background/90 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300" aria-hidden="true" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" aria-hidden="true" />
                <span className="mx-auto rounded-full border border-border bg-white px-4 py-1 text-[0.66rem] font-medium text-muted-foreground">
                  AI WellnessVision · Dashboard
                </span>
                <span className="w-12" aria-hidden="true" />
              </div>

              <div className="grid gap-3 p-4 sm:grid-cols-[auto_1fr] sm:p-5">
                {/* side rail */}
                <div
                  aria-hidden="true"
                  className="hidden flex-col gap-1.5 rounded-xl border border-border bg-background p-2 sm:flex"
                >
                  {[ScanFace, Eye, Salad, Smile, MessageCircleHeart, Activity].map(
                    (Icon, i) => (
                      <span
                        key={i}
                        className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                          i === 0
                            ? "bg-violet-600 text-white shadow-[0_8px_16px_-8px_rgba(124,58,237,0.7)]"
                            : "text-muted-foreground/60"
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    )
                  )}
                </div>

                {/* main panel */}
                <div className="min-w-0 space-y-3">
                  {/* stat tiles */}
                  <div className="grid grid-cols-3 gap-3">
                    <MockTile label="Skin analysis" tint="bg-violet-500" bars={[70, 88, 60]} />
                    <MockTile label="Eye analysis" tint="bg-sky-500" bars={[55, 72, 84]} />
                    <MockTile label="Diet check" tint="bg-teal-500" bars={[62, 48, 78]} />
                  </div>

                  <div className="grid gap-3 md:grid-cols-[1.4fr_1fr]">
                    {/* vision scan panel */}
                    <div className="relative min-h-[150px] overflow-hidden rounded-xl bg-gradient-to-br from-violet-600 via-purple-500 to-sky-500 p-4">
                      <div
                        aria-hidden="true"
                        className="absolute -right-6 -top-8 h-24 w-24 rounded-full bg-white/15 blur-xl"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute bottom-2 left-10 h-16 w-16 rounded-full bg-cyan-300/20 blur-lg"
                      />
                      <div className="relative">
                        <ScanFace className="h-9 w-9 text-white/95" aria-hidden="true" />
                        <p className="mt-2 text-[0.72rem] font-semibold text-white">
                          Vision analysis · Grad-CAM
                        </p>
                        <p className="text-[0.62rem] leading-relaxed text-white/75">
                          Model attention highlighted for review
                        </p>
                      </div>
                      {/* animated scan line */}
                      {!reduce && (
                        <motion.div
                          aria-hidden="true"
                          className="absolute inset-x-4 top-4 h-8 rounded-full bg-gradient-to-b from-transparent via-white/30 to-transparent"
                          animate={{ y: [0, 88, 0] }}
                          transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
                        />
                      )}
                    </div>

                    {/* assistant chat panel */}
                    <div className="flex flex-col gap-2 rounded-xl border border-border bg-background p-3">
                      <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-violet-600 px-3 py-2 text-[0.62rem] font-medium leading-relaxed text-white">
                        What did the scan notice?
                      </div>
                      <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-border bg-white px-3 py-2 text-[0.62rem] leading-relaxed text-foreground/85">
                        The highlighted regions show where the model focused — here&apos;s
                        what that means in simple words.
                      </div>
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-1 pl-1"
                      >
                        {[0, 1, 2].map((i) => (
                          <motion.span
                            key={i}
                            className="h-1.5 w-1.5 rounded-full bg-violet-400"
                            animate={reduce ? undefined : { y: [0, -3, 0] }}
                            transition={{
                              duration: 0.9,
                              repeat: Infinity,
                              delay: i * 0.15,
                              ease: "easeInOut",
                            }}
                          />
                        ))}
                        <span className="ml-1 text-[0.58rem] text-muted-foreground">
                          assistant is typing
                        </span>
                      </div>
                      <div className="mt-auto flex flex-wrap gap-1 pt-1" aria-label="Supported languages">
                        {["EN", "TA", "ML", "KN", "TE", "HI"].map((l) => (
                          <span
                            key={l}
                            className="rounded-md border border-border bg-white px-1.5 py-0.5 text-[0.58rem] font-semibold text-muted-foreground"
                          >
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <figcaption className="mt-4 text-center text-xs text-muted-foreground">
              Illustrative interface mockup — not an actual product screenshot.
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </header>
  );
}

/* ---------- mockup building block ---------- */

function MockTile({
  label,
  tint,
  bars,
}: {
  label: string;
  tint: string;
  bars: number[];
}) {
  return (
    <div className="rounded-xl border border-border bg-background p-2.5">
      <div className="flex items-center gap-1.5">
        <span className={`h-1.5 w-1.5 rounded-full ${tint}`} aria-hidden="true" />
        <p className="truncate text-[0.6rem] font-semibold text-foreground/80">{label}</p>
      </div>
      <div className="mt-2 flex items-end gap-1" aria-hidden="true">
        {bars.map((h, i) => (
          <span
            key={i}
            className={`w-2 rounded-sm ${tint}`}
            style={{ height: `${h * 0.24}px`, opacity: 0.25 + (i / bars.length) * 0.5 }}
          />
        ))}
        <span className="ml-auto rounded bg-white px-1 py-0.5 text-[0.52rem] font-medium text-muted-foreground">
          preliminary
        </span>
      </div>
    </div>
  );
}
