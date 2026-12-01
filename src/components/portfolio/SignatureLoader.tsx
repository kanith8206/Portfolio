"use client";

/**
 * SignatureLoader — a cinematic, handwriting-style name intro.
 *
 * "Kishore Kanitkan" is rendered in the portfolio's own cursive
 * handwriting font (Great Vibes, `font-signature`) and written out
 * left-to-right as if by hand:
 *
 *   1. A clip-path reveal sweeps the name across the page while a
 *      pen nib glides along the baseline — both driven by one
 *      MotionValue, so they never drift apart.
 *   2. A 00%–100% percentage counter and a thin progress line run
 *      off that same MotionValue — perfectly synchronized with the
 *      pen, hitting 100% exactly as the last letter lands.
 *   3. A small flourish underline is then drawn beneath the name as
 *      the elegant finishing stroke.
 *   4. The ink "settles" (deepens slightly), "Welcome to my
 *      portfolio." fades in, and the overlay lifts away in a
 *      refined fade + slide + soft blur to reveal the homepage.
 *
 * Behaviour:
 *   - Plays once per browser session (sessionStorage).
 *   - Starts only after the cursive font is ready (no fallback flash).
 *   - prefers-reduced-motion: static name, static 100%, brief fade —
 *     no pen motion, no counter animation.
 *   - Failsafe timer guarantees the homepage always reveals.
 *   - Theme tokens reused from the existing light design system.
 *   - All motion runs through MotionValues → zero re-renders per frame.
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

const SESSION_KEY = "kk-intro-shown";
const EXIT_MS = 700;

/**
 * Fired on the window once the signature intro is finished for this page
 * load — the moment the overlay begins lifting, or immediately when the
 * intro is skipped (already shown this session). Sections that need to
 * choreograph an entrance "after the entry" (e.g. the hero light tunnel)
 * listen for this event.
 */
export const INTRO_DONE_EVENT = "kk:intro-done";

/* Ink palette — reused straight from the existing light theme */
const INK_WET = "#7c3aed"; // --primary (fresh ink)
const INK_DRY = "#5b21b6"; // --accent-foreground (dried ink)
const PEN_COLOR = "#6d28d9";

const PEN_EASE = [0.65, 0, 0.35, 1] as const;

/** The graceful finishing stroke drawn beneath the completed name. */
const FLOURISH_D =
  "M 6 26 C 78 34, 196 34, 250 23 C 272 18.5, 294 12, 314 6";

/* ------------------------------ ink timeline ------------------------------ */

interface Timeline {
  writeStart: number;
  writeDur: number;
  flourishAt: number;
  settleAt: number;
  welcomeAt: number;
  exitAt: number;
}

function buildTimeline(startDelay: number): Timeline {
  const writeStart = startDelay;
  const writeDur = 2.2; // the pen writing the full name
  const writeEnd = writeStart + writeDur;
  const flourishAt = writeEnd + 0.1; // finishing stroke after 100%
  const settleAt = flourishAt + 0.5 + 0.12; // ink dries
  const welcomeAt = settleAt + 0.34;
  const exitAt = welcomeAt + 1.0; // hold the signed name briefly
  return { writeStart, writeDur, flourishAt, settleAt, welcomeAt, exitAt };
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

/** Resolves once the cursive font is actually usable (capped, never hangs). */
function useSignatureFontReady(): boolean {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let cancelled = false;
    const finish = () => {
      if (!cancelled) setReady(true);
    };
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(finish).catch(finish);
      const cap = window.setTimeout(finish, 1200);
      return () => {
        cancelled = true;
        window.clearTimeout(cap);
      };
    }
    finish();
  }, []);
  return ready;
}

export function SignatureLoader() {
  const mounted = useMounted();
  const alreadyShown = useIntroAlreadyShown();
  const fontReady = useSignatureFontReady();
  const [phase, setPhase] = useState<Phase>("playing");
  const reduce = useReducedMotion() ?? false;

  /* The timeline starts only once the cursive font is ready. */
  const timeline = useMemo(
    () => (fontReady ? buildTimeline(reduce ? 0.1 : 0.35) : null),
    [fontReady, reduce]
  );

  /*
   * One MotionValue drives everything: the clip reveal, the pen nib,
   * the 00–100% counter and the progress line — so they are all in
   * lockstep by construction. MotionValues mutate outside React,
   * meaning zero re-renders while the name is being written.
   */
  const write = useMotionValue(0);
  const clipPath = useTransform(
    write,
    (v) => `inset(-20% ${(1 - v) * 100}% -20% 0)`
  );
  const penLeft = useTransform(write, (v) => `${v * 100}%`);
  const counterText = useTransform(
    write,
    (v) => `${String(Math.round(v * 100)).padStart(2, "0")}%`
  );

  /* Reduced motion → the name rests fully written at 100%. */
  useEffect(() => {
    if (reduce) write.set(1);
  }, [reduce, write]);

  /* Drive the pen in lockstep with the counter. */
  useEffect(() => {
    if (!timeline || alreadyShown || reduce) return;
    const controls = animate(write, 1, {
      delay: timeline.writeStart,
      duration: timeline.writeDur,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [timeline, alreadyShown, reduce, write]);

  useEffect(() => {
    if (!mounted || alreadyShown || !timeline) return;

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

  /*
   * Announce "entry finished" so post-entry choreography can begin:
   *   - intro playing  → fired the moment the overlay starts lifting;
   *   - intro skipped  → fired immediately (already seen this session).
   * Firing more than once per load is harmless — listeners are idempotent.
   */
  useEffect(() => {
    if (mounted && alreadyShown) {
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
    }
  }, [mounted, alreadyShown]);

  useEffect(() => {
    if (phase === "leaving" || phase === "done") {
      window.dispatchEvent(new Event(INTRO_DONE_EVENT));
    }
  }, [phase]);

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
          {/* Faint paper warmth behind the name */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[380px] w-[520px] max-w-[92vw] -translate-x-1/2 -translate-y-1/2 rounded-[48px] bg-violet-200/10 blur-[90px]"
          />

          {/* ---------- the handwritten name ---------- */}
          <div className="relative inline-block">
            <motion.span
              className="block whitespace-nowrap px-3 pb-4 pt-3 font-signature text-[clamp(2.5rem,9vw,4.25rem)] leading-none text-primary"
              style={reduce ? undefined : { clipPath }}
              animate={timeline ? { color: [INK_WET, INK_DRY] } : undefined}
              transition={{
                delay: reduce ? 0 : timeline?.settleAt ?? 0,
                duration: 0.55,
                ease: "easeInOut",
              }}
            >
              {profile.shortName}
            </motion.span>

            {/* The pen nib — glides along the baseline while writing */}
            {!reduce && timeline && (
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[24%] h-[7px] w-[7px] -translate-x-1/2 rounded-full"
                style={{ left: penLeft, backgroundColor: PEN_COLOR }}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 1, 0] }}
                transition={{
                  delay: timeline.writeStart,
                  duration: timeline.writeDur,
                  times: [0, 0.04, 0.94, 1],
                  ease: "linear",
                }}
              />
            )}
          </div>

          {/* Finishing stroke — a small flourish under the completed name */}
          <svg
            viewBox="0 0 320 36"
            aria-hidden="true"
            className="mt-1 h-7 w-60 max-w-[70vw] sm:w-72"
          >
            {reduce ? (
              <path
                d={FLOURISH_D}
                fill="none"
                stroke={INK_DRY}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ) : !timeline ? null : (
              <motion.path
                d={FLOURISH_D}
                fill="none"
                stroke={INK_WET}
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{
                  pathLength: {
                    delay: timeline.flourishAt,
                    duration: 0.5,
                    ease: PEN_EASE,
                  },
                  opacity: { delay: timeline.flourishAt, duration: 0.02 },
                }}
              />
            )}
          </svg>

          {/* ---------- percentage + line → welcome message ---------- */}
          {/* Mounted only when the timeline exists, so every delay below
              counts from the moment the pen actually starts writing. */}
          {timeline && (
          <div className="relative mt-7 h-16 w-full">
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
                  style={reduce ? { scaleX: 1 } : { scaleX: write }}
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
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
