"use client";

/**
 * Mockup kit for the Smart Rescue visual project gallery.
 *
 * The mockups are clearly illustrative UI designs (NOT screenshots of a
 * deployed app). They are rendered as fixed-size design canvases that are
 * scaled to fit whatever space the gallery gives them — so they behave
 * exactly like images: crisp composition, predictable layout, and a single
 * transform for hover-zoom and lightbox enlargement.
 */

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Battery, Lock, Shield, Wifi } from "lucide-react";

/** Fixed design-canvas dimensions for each frame type. */
export const SR_DESIGN = {
  desktop: { width: 1280, height: 800 },
  mobile: { width: 390, height: 780 },
} as const;

export type SrFrame = keyof typeof SR_DESIGN;

/**
 * Scales a fixed-size design canvas to the width of its container.
 * `zoom` slightly enlarges the canvas — driven by hover/focus state in the
 * gallery tiles for a smooth, reliable zoom effect.
 */
export function ScaledCanvas({
  width,
  height,
  zoom = false,
  children,
}: {
  width: number;
  height: number;
  /** Slightly enlarges the canvas (hover zoom in gallery tiles) */
  zoom?: boolean;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / width);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [width]);

  return (
    <div
      ref={ref}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: `${width} / ${height}` }}
    >
      {scale !== null && (
        <div
          className="absolute left-0 top-0 origin-top-left transition-transform duration-700 ease-out will-change-transform"
          style={{ width, height, transform: `scale(${zoom ? scale * 1.03 : scale})` }}
        >
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * Desktop browser window chrome. The URL label uses the platform's real
 * application routes (from the repository) and the chrome carries an
 * explicit "Illustrative preview" tag so the mockup is never mistaken
 * for a real screenshot.
 */
export function BrowserFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0a1220] shadow-[0_30px_80px_-30px_rgba(2,6,23,0.9)]">
      <div className="flex h-[52px] shrink-0 items-center gap-4 border-b border-white/10 bg-[#0d1526] px-5">
        <div className="flex shrink-0 items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]/80" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]/80" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]/80" />
        </div>
        <div className="mx-auto flex h-8 w-full max-w-[520px] items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3.5">
          <Lock className="h-3 w-3 shrink-0 text-slate-500" aria-hidden="true" />
          <span className="truncate text-[12px] text-slate-400">{label}</span>
        </div>
        <span className="hidden shrink-0 items-center rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-500 md:inline-flex">
          Illustrative preview
        </span>
      </div>
      <div className="relative min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

/**
 * Phone bezel with status bar. The screen content is provided by each
 * mobile mockup (the canvas IS the phone, so it scales as one unit).
 */
export function PhoneFrame({ children }: { children: ReactNode }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[46px] border-[9px] border-black shadow-[0_30px_80px_-30px_rgba(2,6,23,0.9)]">
      <div className="relative flex h-full w-full flex-col overflow-hidden rounded-[37px] bg-[#0a1220]">
        {/* Status bar */}
        <div className="relative flex h-11 shrink-0 items-center justify-between px-7 pt-1">
          <span className="text-[12px] font-semibold text-slate-300">9:41</span>
          {/* Dynamic island */}
          <span
            className="absolute left-1/2 top-2 h-[20px] w-[86px] -translate-x-1/2 rounded-full bg-black"
            aria-hidden="true"
          />
          <span className="flex items-center gap-1.5 text-slate-300" aria-hidden="true">
            <Wifi className="h-[13px] w-[13px]" />
            <Battery className="h-[15px] w-[15px]" />
          </span>
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col overflow-hidden">{children}</div>
      </div>
    </div>
  );
}

/** Small brand mark reused in mockup sidebars. */
export function MockLogo({ tone = "red" }: { tone?: "red" | "blue" }) {
  const bg = tone === "red" ? "bg-[#ef4444]/15 text-[#f87171]" : "bg-blue-500/15 text-blue-300";
  const border = tone === "red" ? "border-red-400/30" : "border-blue-400/30";
  return (
    <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${border} ${bg}`}>
      <Shield className="h-4 w-4" aria-hidden="true" />
    </span>
  );
}
