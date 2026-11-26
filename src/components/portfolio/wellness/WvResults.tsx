"use client";

/**
 * Performance metrics + screenshot gallery.
 *
 * HONESTY FIRST:
 *  - Metrics render as REPORTED PROJECT RESULTS with baselines, deltas and a
 *    clear "not clinically validated" disclaimer.
 *  - The gallery renders honest empty placeholders — no generated imagery
 *    pretends to be product UI.
 */

import { motion } from "framer-motion";
import { BadgeCheck, ImageOff, Info } from "lucide-react";
import { Reveal } from "../Reveal";
import {
  WV_GALLERY,
  WV_GALLERY_NOTE,
  WV_METRICS,
  WV_METRICS_DISCLAIMER,
  type WvMetric,
} from "./wv-content";
import { WvCountUp, WvSection } from "./WvShared";

const RING_R = 52;
const RING_C = 2 * Math.PI * RING_R;

export function WvResults() {
  return (
    <>
      {/* ================= METRICS ================= */}
      <WvSection
        id="performance"
        eyebrow="Reported results"
        title="The numbers, honestly framed."
        intro="Two headline benchmarks from the project's own experimental evaluation — each shown with its baseline configuration and the improvement over it."
      >
        <div className="grid gap-5 md:grid-cols-2">
          {WV_METRICS.map((metric, i) => (
            <Reveal key={metric.id} delay={0.08 * i} y={26}>
              <MetricCard metric={metric} />
            </Reveal>
          ))}
        </div>

        {/* disclaimer */}
        <Reveal delay={0.15}>
          <p className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50/70 px-5 py-4 text-[0.82rem] leading-relaxed text-amber-900">
            <Info className="mt-0.5 h-4.5 w-4.5 shrink-0 text-amber-600" aria-hidden="true" />
            <span>
              <strong className="font-semibold">Reported project results — not clinically validated.</strong>{" "}
              {WV_METRICS_DISCLAIMER}
            </span>
          </p>
        </Reveal>
      </WvSection>

      {/* ================= GALLERY ================= */}
      <WvSection
        id="gallery"
        eyebrow="Inside the app"
        title="Screenshots — reserved for the real build."
        intro="Each slot below is waiting for a genuine capture of the platform. Until those screenshots exist, the placeholders stay visibly empty."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WV_GALLERY.map((shot, i) => (
            <Reveal key={shot.id} delay={0.05 * (i % 3)} y={26}>
              <figure className="group flex h-full flex-col">
                <div className="flex aspect-video flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-muted/30 px-5 text-center transition-colors group-hover:border-violet-300 group-hover:bg-violet-50/30">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-white text-muted-foreground/60 transition-colors group-hover:border-violet-200 group-hover:text-violet-500">
                    <shot.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <p className="text-xs font-semibold text-foreground/70">{shot.title}</p>
                  <p className="text-[0.68rem] uppercase tracking-[0.12em] text-muted-foreground/70">
                    Placeholder — awaiting real screenshot
                  </p>
                </div>
                <figcaption className="mt-3 px-1">
                  <p className="text-[0.8rem] leading-relaxed text-muted-foreground">
                    {shot.caption}
                  </p>
                  <code className="mt-1.5 inline-block rounded bg-muted px-1.5 py-0.5 text-[0.64rem] text-muted-foreground">
                    {shot.path}
                  </code>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-6 flex items-start gap-2.5 rounded-2xl border border-border bg-muted/50 px-4 py-3.5 text-xs leading-relaxed text-muted-foreground">
            <ImageOff className="mt-0.5 h-4 w-4 shrink-0 text-violet-500" aria-hidden="true" />
            <span>{WV_GALLERY_NOTE}</span>
          </p>
        </Reveal>
      </WvSection>
    </>
  );
}

/* ---------- metric card ---------- */

function MetricCard({ metric }: { metric: WvMetric }) {
  const delta = metric.reported - metric.baseline;
  const baselineAngle = 360 * (metric.baseline / 100);

  return (
    <article className="flex h-full flex-col rounded-3xl border border-border bg-card p-6 shadow-[0_24px_50px_-32px_rgba(28,25,23,0.35)] transition-all hover:-translate-y-1 hover:border-violet-200 sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="font-display text-base font-bold text-foreground">{metric.label}</h3>
        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[0.7rem] font-bold text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          +{delta} pts vs baseline
        </span>
      </div>

      <div className="mt-5 flex flex-col items-center gap-6 sm:flex-row sm:gap-7">
        {/* ring + HTML count-up overlay */}
        <div className="relative h-32 w-32 shrink-0">
          <svg
            viewBox="0 0 120 120"
            className="h-32 w-32"
            role="img"
            aria-label={`${metric.label}: reported ${metric.reported} percent against a baseline of ${metric.baseline} percent`}
          >
            <defs>
              <linearGradient id={`wv-ring-${metric.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#7c3aed" />
                <stop offset="100%" stopColor="#0ea5e9" />
              </linearGradient>
            </defs>
            {/* track */}
            <circle
              cx="60"
              cy="60"
              r={RING_R}
              fill="none"
              stroke="#ece9e2"
              strokeWidth="12"
            />
            {/* reported arc */}
            <motion.circle
              cx="60"
              cy="60"
              r={RING_R}
              fill="none"
              stroke={`url(#wv-ring-${metric.id})`}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={RING_C}
              initial={{ strokeDashoffset: RING_C }}
              whileInView={{ strokeDashoffset: RING_C * (1 - metric.reported / 100) }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              transform="rotate(-90 60 60)"
            />
            {/* baseline marker */}
            <g transform={`rotate(${baselineAngle} 60 60)`} aria-hidden="true">
              <line x1="60" y1="10" x2="60" y2="18" stroke="#a8a29e" strokeWidth="2" strokeLinecap="round" />
            </g>
          </svg>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"
          >
            <WvCountUp
              to={metric.reported}
              suffix="%"
              className="font-display text-2xl font-bold text-foreground"
            />
            <span className="mt-0.5 text-[0.55rem] uppercase tracking-[0.14em] text-stone-400">
              reported
            </span>
          </div>
        </div>

        {/* baseline comparison bars */}
        <div className="w-full min-w-0 flex-1 space-y-3.5">
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-muted-foreground">Baseline configuration</span>
              <span className="font-semibold text-foreground/70">{metric.baseline}%</span>
            </div>
            <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <motion.div
                className="h-full rounded-full bg-stone-300"
                initial={{ width: 0 }}
                whileInView={{ width: `${metric.baseline}%` }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-foreground">Reported result</span>
              <span className="font-bold text-violet-700">{metric.reported}%</span>
            </div>
            <div className="mt-1.5 h-3 overflow-hidden rounded-full bg-muted" aria-hidden="true">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-violet-600 to-sky-500"
                initial={{ width: 0 }}
                whileInView={{ width: `${metric.reported}%` }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 1.4, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
          <p className="text-[0.68rem] text-muted-foreground">
            Ring marker shows the baseline position on the reported scale.
          </p>
        </div>
      </div>

      <p className="mt-5 flex items-start gap-2 border-t border-border pt-4 text-xs leading-relaxed text-muted-foreground">
        <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-violet-500" aria-hidden="true" />
        {metric.note}
      </p>
    </article>
  );
}
