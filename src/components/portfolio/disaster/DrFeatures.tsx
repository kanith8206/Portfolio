"use client";

/**
 * Key Features — nine animated capability cards.
 * Each card pairs a Lucide icon tile with a capability tag, revealing on
 * scroll with a stagger and lifting on hover (reduced-motion safe via Reveal).
 */

import { Reveal } from "../Reveal";
import { DR_FEATURES } from "./dr-content";
import { DrSection } from "./DrShared";

export function DrFeatures() {
  return (
    <DrSection
      id="features"
      eyebrow="What it does"
      title="Nine capabilities, one coordinated loop."
      intro="From the first distress tap to the closed incident — every capability below exists in the shipped system, not on a wishlist."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DR_FEATURES.map((feature, i) => (
          <Reveal key={feature.title} delay={0.05 * (i % 3)} y={26}>
            <article
              className={`group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-violet-200 ${feature.glow}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${feature.iconWrap} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3`}
                >
                  <feature.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span
                  className={`rounded-full border px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.1em] ${feature.chip}`}
                >
                  {feature.tag}
                </span>
              </div>
              <h3 className="mt-4 font-display text-sm font-bold leading-snug text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted-foreground">
                {feature.description}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
    </DrSection>
  );
}
