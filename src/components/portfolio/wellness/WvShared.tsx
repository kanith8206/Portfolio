"use client";

/**
 * Shared building blocks for the AI WellnessVision case-study page.
 * Small, focused primitives reused by every section component.
 */

import { animate, useInView, useReducedMotion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "../Reveal";

/** Smooth-scrolls to a section id, collapsing to instant jump under reduced motion. */
export function smoothScrollTo(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Small uppercase eyebrow label with accent dashes. */
export function WvEyebrow({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-8 bg-gradient-to-r from-violet-500 to-sky-400" aria-hidden="true" />
      <span className="text-xs font-semibold uppercase tracking-[0.22em] text-violet-700">
        {children}
      </span>
    </div>
  );
}

interface WvSectionProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
  className?: string;
}

/** Standard section shell: anchor id + eyebrow + display heading + intro. */
export function WvSection({ id, eyebrow, title, intro, children, className }: WvSectionProps) {
  return (
    <section id={id} aria-label={title} className={cn("scroll-mt-28", className)}>
      <Reveal>
        <WvEyebrow>{eyebrow}</WvEyebrow>
        <h2 className="mt-4 max-w-2xl font-display text-2xl font-bold tracking-tight text-foreground text-balance sm:text-3xl lg:text-4xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {intro}
          </p>
        )}
      </Reveal>
      <div className="mt-8 md:mt-10">{children}</div>
    </section>
  );
}

/** Count-up number that starts when scrolled into view. Reduced-motion safe. */
export function WvCountUp({
  to,
  duration = 1.8,
  suffix = "",
  className,
}: {
  to: number;
  duration?: number;
  suffix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, reduce, to, duration]);

  // Reduced motion renders the final value directly — no state churn
  const shown = reduce ? to : value;

  return (
    <span ref={ref} className={className}>
      {shown}
      {suffix}
    </span>
  );
}

/** Honest disabled link placeholder — used when a real URL isn't available yet. */
export function WvDisabledLink({
  icon: Icon,
  label,
}: {
  icon: LucideIcon;
  label: string;
}) {
  return (
    <span
      title={`${label} — link to be added`}
      aria-disabled="true"
      className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border bg-white/60 px-5 py-2.5 text-sm font-medium text-muted-foreground/60"
    >
      <Icon className="h-4 w-4" aria-hidden="true" />
      {label} — to be added
    </span>
  );
}
