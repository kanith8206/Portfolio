"use client";

/**
 * Features — six interactive capability cards + the inclusive-by-design strip.
 */

import { motion, useReducedMotion } from "framer-motion";
import { Languages } from "lucide-react";
import { Reveal } from "../Reveal";
import { WV_FEATURES, WV_INCLUSION, WV_LANGUAGES } from "./wv-content";
import { WvSection } from "./WvShared";

export function WvFeatures() {
  const reduce = useReducedMotion();

  return (
    <WvSection
      id="features"
      eyebrow="What the platform does"
      title="Eight capabilities, one inclusive pipeline."
      intro="Every capability feeds the same loop: capture, analyse, explain, converse. Explore each card to see its role in the pipeline."
    >
      {/* ---------- feature cards ---------- */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5">
        {WV_FEATURES.map((feature, i) => (
          <Reveal key={feature.title} delay={0.05 * (i % 3)} y={26}>
            <motion.article
              whileHover={reduce ? undefined : { y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 26 }}
              className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card p-6 transition-shadow duration-300 ${feature.glow} hover:border-violet-200`}
            >
              {/* hover wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-br from-violet-50/0 via-white/0 to-sky-50/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-hover:from-violet-50/80 group-hover:to-sky-50/50"
              />

              {/* index watermark */}
              <span
                aria-hidden="true"
                className="absolute right-5 top-4 font-display text-3xl font-bold text-foreground/[0.06] transition-colors group-hover:text-violet-600/15"
              >
                {String(i + 1).padStart(2, "0")}
              </span>

              <div className="relative">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 ${feature.iconWrap}`}
                >
                  <feature.icon className="h-5.5 w-5.5" aria-hidden="true" />
                </span>

                <h3 className="mt-4 font-display text-base font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>

                <span
                  className={`mt-4 inline-flex items-center rounded-full border px-3 py-1 text-[0.68rem] font-semibold ${feature.chip}`}
                >
                  {feature.tag}
                </span>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>

      {/* ---------- inclusive by design ---------- */}
      <Reveal delay={0.1}>
        <div className="mt-10 overflow-hidden rounded-3xl border border-border bg-white shadow-[0_28px_60px_-36px_rgba(28,25,23,0.35)]">
          <div className="flex items-center gap-3 border-b border-border bg-gradient-to-r from-violet-50 via-white to-sky-50 px-6 py-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-violet-600 text-white">
              <Languages className="h-4.5 w-4.5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-sm font-bold text-foreground">
                Inclusive by design
              </h3>
              <p className="text-xs text-muted-foreground">
                Built for the users generic health platforms leave behind.
              </p>
            </div>
          </div>

          <div className="grid gap-px bg-border md:grid-cols-3">
            {WV_INCLUSION.map(({ icon: Icon, title, text }) => (
              <div key={title} className="bg-white px-6 py-5">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4.5 w-4.5 text-violet-600" aria-hidden="true" />
                  <h4 className="text-sm font-semibold text-foreground">{title}</h4>
                </div>
                <p className="mt-2 text-[0.83rem] leading-relaxed text-muted-foreground">
                  {text}
                </p>
              </div>
            ))}
          </div>

          {/* language chips */}
          <div className="border-t border-border bg-background/70 px-6 py-4">
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
              Supported languages
            </p>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label="Supported languages">
              {WV_LANGUAGES.map((lang) => (
                <li
                  key={lang.code}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3.5 py-1.5 text-xs font-medium text-foreground/85"
                >
                  <span className="font-display text-sm">{lang.native}</span>
                  <span className="rounded bg-accent px-1.5 py-0.5 text-[0.6rem] font-bold text-accent-foreground">
                    {lang.code}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </WvSection>
  );
}
