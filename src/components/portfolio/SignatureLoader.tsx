"use client";

/**
 * SignatureLoader — a cinematic, pen-written signature preloader.
 *
 * "Kishore Kanitkan" is hand-written as a custom SVG signature
 * (generated pen geometry — NOT a cursive font):
 *
 *   1. The pen writes "Kishore", dots the i, writes "Kanitkan",
 *      dots the i, crosses the t — progressively, left to right.
 *   2. A 00%–100% percentage counter runs underneath, with a thin
 *      progress line below it — both driven by the same MotionValue
 *      and synchronized to the signing (they hit 100% exactly when
 *      the last letter stroke completes).
 *   3. The signature then closes with an elegant finishing stroke —
 *      the underline flourish — drawn after 100%.
 *   4. A subtle ink "settle" deepens the violet as the ink dries,
 *      then "Welcome to my portfolio." fades in.
 *   5. After a brief hold, the overlay lifts away in a refined
 *      fade + slide + soft blur to reveal the homepage.
 *
 * Behaviour:
 *   - Plays once per browser session (sessionStorage).
 *   - prefers-reduced-motion: static signature, static 100%,
 *     brief fade — no pen motion, no counter animation.
 *   - Failsafe timer guarantees the homepage always reveals.
 *   - Theme tokens reused from the existing light design system.
 *   - Counter updates through a MotionValue → zero React re-renders.
 */

import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import {
  SIGNATURE_STROKES,
  SIGNATURE_VIEWBOX,
  type SignatureStroke,
  type SignatureStrokeKind,
} from "@/data/signature-paths";

const SESSION_KEY = "kk-intro-shown";
const EXIT_MS = 700;

/* Ink palette — reused straight from the existing light theme */
const INK_WET = "#7c3aed"; // --primary (fresh ink)
const INK_DRY = "#5b21b6"; // --accent-foreground (dried ink)
const PEN_COLOR = "#6d28d9";

const PEN_EASE = [0.65, 0, 0.35, 1] as const;

/* ------------------------------ pen timeline ------------------------------ */

interface StrokeTiming {
  stroke: SignatureStroke;
  delay: number;
  duration: number;
}

interface Timeline {
  strokes: StrokeTiming[];
  /** Name complete — the counter/line hit 100% exactly here. */
  inkEnd: number;
  /** Every stroke finished, flourish included. */
  drawEnd: number;
  /** Ink "dries" (colour deepens). */
  settleAt: number;
  /** "Welcome to my portfolio." fades in. */
  welcomeAt: number;
  /** Overlay begins its exit. */
  exitAt: number;
}

/** Seconds a stroke of each kind takes, and the pen pause after it. */
const STROKE_SECONDS: Record<SignatureStrokeKind, number> = {
  word: 0.85,
  dot: 0.12,
  cross: 0.16,
  flourish: 0.55,
};
const PAUSE_AFTER: Record<SignatureStrokeKind, number> = {
  word: 0.06,
  dot: 0.16,
  cross: 0.1,
  flourish: 0,
};

function buildTimeline(startDelay: number): Timeline {
  let t = startDelay;
  const strokes = SIGNATURE_STROKES.map((stroke) => {
    const duration = STROKE_SECONDS[stroke.kind];
    const timing: StrokeTiming = { stroke, delay: t, duration };
    t += duration + PAUSE_AFTER[stroke.kind];
    return timing;
  });

  /* The name finishes with the t-cross; the flourish is the
     finishing stroke drawn after the counter reaches 100%. */
  const letterStrokes = strokes.filter((s) => s.stroke.kind !== "flourish");
  const lastLetter = letterStrokes[letterStrokes.length - 1];
  const inkEnd = lastLetter.delay + lastLetter.duration;

  const drawEnd = t - PAUSE_AFTER.flourish;
  const settleAt = drawEnd + 0.12;
  const welcomeAt = settleAt + 0.34;
  const exitAt = welcomeAt + 1.0;
  return { strokes, inkEnd, drawEnd, settleAt, welcomeAt, exitAt };
}

/* -------------------------------- component ------------------------------- */

type Phase = "playing" | "leaving" | "done";

const emptySubscribe = () => () => {};

/** True once the component has hydrated on the client. */
function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

/*
 * Read the "already seen" flag exactly once per page load, into stable state.
 * (It must NOT be a live external store — the loader itself marks the session
 * as seen right after mounting, which would otherwise invalidate the snapshot
 * and unmount the overlay instantly.)
 */
let sessionSeenCache: boolean | null = null;
function readSessionSeen(): boolean {
  if (sessionSeenCache === null) {
    try {
      sessionSeenCache = sessionStorage.getItem(SESSION_KEY) === "1";
    } catch {
      sessionSeenCache = false;
    }
  }
  return sessionSeenCache;
}

function useIntroAlreadyShown(): boolean {
  const [seen] = useState(
    () => typeof window !== "undefined" && readSessionSeen()
  );
  return seen;
}

export function SignatureLoader() {
  const mounted = useMounted();
  const alreadyShown = useIntroAlreadyShown();
  const [phase, setPhase] = useState<Phase>("playing");
  const reduce = useReducedMotion();

  const timeline = useMemo(() => buildTimeline(reduce ? 0.1 : 0.35), [reduce]);

  /*
   * 0–100 signing progress, shared by the percentage counter and the
   * thin line beneath it. MotionValues mutate outside React, so the
   * counter ticks without a single re-render.
   */
  const progress = useMotionValue(0);
  const counterText = useTransform(
    progress,
    (v) => `${String(Math.round(v)).padStart(2, "0")}%`
  );
  const lineScale = useTransform(progress, [0, 100], [0, 1]);

  /* Reduced motion → the counter rests at 100%, line already full. */
  useEffect(() => {
    if (reduce) progress.set(100);
  }, [reduce, progress]);

  /* Drive the counter in lockstep with the letter strokes. */
  useEffect(() => {
    if (!mounted || alreadyShown || reduce) return;
    const controls = animate(progress, 100, {
      delay: timeline.strokes[0].delay,
      duration: Math.max(timeline.inkEnd - timeline.strokes[0].delay, 0.1),
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [mounted, alreadyShown, reduce, progress, timeline]);

  useEffect(() => {
    if (!mounted || alreadyShown) return;

    const timers: number[] = [];
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      /* private mode — intro simply replays next visit */
    }

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      timers.push(window.setTimeout(() => setPhase("leaving"), 1900));
      timers.push(window.setTimeout(() => setPhase("done"), 2400));
    } else {
      timers.push(window.setTimeout(() => setPhase("leaving"), timeline.exitAt * 1000));
      timers.push(
        window.setTimeout(() => setPhase("done"), timeline.exitAt * 1000 + EXIT_MS)
      );
    }
    // Failsafe — the homepage must always reveal, even if something breaks.
    timers.push(window.setTimeout(() => setPhase("done"), 9500));

    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [mounted, alreadyShown, timeline]);

  // Lock scrolling while the intro is on screen
  useEffect(() => {
    if (!mounted || alreadyShown || phase === "done") return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mounted, alreadyShown, phase]);

  if (!mounted || alreadyShown || phase === "done") return null;

  return (
    <AnimatePresence>
      {phase !== "done" && (
        <motion.div
          key="signature-loader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -32, scale: 1.02, filter: "blur(10px)" }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background px-6"
        >
          {/* Faint paper warmth behind the signature */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-[48px] bg-violet-200/10 blur-[90px]"
          />

          {/* ---------------- the signature ---------------- */}
          <svg
            viewBox={SIGNATURE_VIEWBOX}
            className="w-full max-w-[560px]"
            role="img"
            aria-label={`Handwritten signature of ${profile.fullName}`}
          >
            {timeline.strokes.map(({ stroke, delay, duration }, index) =>
              reduce ? (
                <path
                  key={index}
                  d={stroke.d}
                  fill="none"
                  stroke={INK_DRY}
                  strokeWidth={stroke.width}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <motion.path
                  key={index}
                  d={stroke.d}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0, opacity: 0, stroke: INK_WET }}
                  animate={{
                    pathLength: 1,
                    opacity: 1,
                    stroke: [INK_WET, INK_WET, INK_DRY],
                    strokeWidth: [
                      stroke.width,
                      stroke.width,
                      stroke.width * 1.12,
                      stroke.width * 0.96,
                    ],
                  }}
                  transition={{
                    pathLength: { delay, duration, ease: PEN_EASE },
                    opacity: { delay, duration: 0.02 },
                    stroke: { delay: timeline.settleAt, duration: 0.55, ease: "easeInOut" },
                    strokeWidth: {
                      delay: timeline.settleAt,
                      duration: 0.55,
                      times: [0, 0.45, 0.75, 1],
                      ease: "easeInOut",
                    },
                  }}
                />
              )
            )}

            {/* The pen nib — glides along each stroke (progressively enhanced) */}
            {!reduce &&
              timeline.strokes.map(({ stroke, delay, duration }, index) => (
                <motion.circle
                  key={`pen-${index}`}
                  className="kk-pen"
                  r={2.7}
                  fill={PEN_COLOR}
                  style={{ offsetPath: `path("${stroke.d}")` }}
                  initial={{ offsetDistance: "0%", opacity: 0 }}
                  animate={{ offsetDistance: "100%", opacity: [0, 1, 1, 0] }}
                  transition={{
                    offsetDistance: { delay, duration, ease: "linear" },
                    opacity: { delay, duration, times: [0, 0.05, 0.92, 1] },
                  }}
                />
              ))}
          </svg>

          {/* ---------- percentage + line → welcome message ---------- */}
          <div className="relative mt-9 h-16 w-full">
            {/* Counter + progress line — visible while the pen writes */}
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 flex flex-col items-center"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{
                delay: reduce ? 1.4 : timeline.settleAt,
                duration: 0.4,
                ease: "easeInOut",
              }}
            >
              <motion.span className="font-display text-xs font-medium tabular-nums tracking-[0.3em] text-muted-foreground">
                {reduce ? "100%" : counterText}
              </motion.span>
              <div className="mt-3.5 h-px w-44 overflow-hidden bg-border">
                <motion.div
                  className="h-full w-full origin-left bg-primary/70"
                  style={reduce ? { scaleX: 1 } : { scaleX: lineScale }}
                />
              </div>
            </motion.div>

            {/* Welcome — takes over once the ink has settled */}
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center text-center"
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: reduce ? 0.5 : timeline.welcomeAt,
                duration: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <span className="h-px w-10 bg-primary/50" aria-hidden="true" />
              <p className="mt-3.5 text-[0.68rem] font-semibold uppercase leading-relaxed tracking-[0.4em] text-muted-foreground">
                Welcome to my portfolio.
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
