"use client";

/**
 * SignatureLoader — the site's signature first impression.
 *
 * - Draws "Kishore Kanitkan" with an SVG stroke animation, like signing with a pen
 * - Shows a moving pen dot, a hand-drawn flourish, then the subtitle
 * - Runs once per browser session (sessionStorage)
 * - Skipped entirely for prefers-reduced-motion users
 * - Waits for the handwriting font (with a safety timeout) before drawing
 */

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const SESSION_KEY = "kk-intro-shown";
/** Total time before the overlay starts leaving (ms) */
const HOLD_MS = 3100;
/** Overlay leave transition (ms) */
const EXIT_MS = 600;

type Phase = "preparing" | "playing" | "leaving" | "done";

export function SignatureLoader() {
  const [phase, setPhase] = useState<Phase>("preparing");

  useEffect(() => {
    let cancelled = false;
    const timers: number[] = [];
    const rafIds: number[] = [];

    const start = () => {
      if (cancelled) return;
      setPhase("playing");
      sessionStorage.setItem(SESSION_KEY, "1");
      timers.push(window.setTimeout(() => setPhase("leaving"), HOLD_MS));
      timers.push(window.setTimeout(() => setPhase("done"), HOLD_MS + EXIT_MS));
    };

    // Decide after one tick so the overlay (and its fonts) are in the document
    timers.push(
      window.setTimeout(() => {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const alreadyShown = sessionStorage.getItem(SESSION_KEY) === "1";

        if (reduced || alreadyShown) {
          sessionStorage.setItem(SESSION_KEY, "1");
          setPhase("done");
          return;
        }

        // Wait for the handwriting font so the SVG strokes real glyphs,
        // but never block longer than the safety timeout.
        const fonts = (document as Document & { fonts?: FontFaceSet }).fonts;
        if (fonts) {
          Promise.race([
            fonts.ready
              .then(() => fonts.load('72px "Great Vibes"'))
              .catch(() => undefined),
            new Promise((resolve) => timers.push(window.setTimeout(resolve, 1100))),
          ]).then(() => {
            if (cancelled) return;
            rafIds.push(
              requestAnimationFrame(() => rafIds.push(requestAnimationFrame(start)))
            );
          });
        } else {
          timers.push(window.setTimeout(start, 350));
        }
      }, 0)
    );

    return () => {
      cancelled = true;
      timers.forEach((t) => window.clearTimeout(t));
      rafIds.forEach((r) => cancelAnimationFrame(r));
    };
  }, []);

  // Lock scrolling while the intro is on screen
  useEffect(() => {
    const active = phase === "preparing" || phase === "playing" || phase === "leaving";
    document.body.style.overflow = active ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <AnimatePresence>
      {(phase === "preparing" || phase === "playing" || phase === "leaving") && (
        <motion.div
          key="signature-loader"
          role="status"
          aria-label="Loading portfolio"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -40, scale: 1.02 }}
          transition={{ duration: EXIT_MS / 1000, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#faf9f7] px-6"
        >
          {/* Soft ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-300/20 blur-[110px]"
          />

          <div className="relative w-full max-w-2xl">
            <svg
              viewBox="0 0 640 190"
              className="w-full"
              role="img"
              aria-label={`Signature of ${profile.fullName}`}
            >
              <text
                x="320"
                y="104"
                textAnchor="middle"
                textLength="540"
                lengthAdjust="spacingAndGlyphs"
                fontSize="72"
                className={`font-signature ${
                  phase === "playing" ? "signature-stroke" : "opacity-0"
                }`}
              >
                {profile.shortName}
              </text>
              {/* Hand-drawn flourish under the name */}
              <path
                d="M 175 138 C 260 156, 400 122, 475 134"
                fill="none"
                stroke="#8b5cf6"
                strokeWidth="2.4"
                strokeLinecap="round"
                className={phase === "playing" ? "signature-flourish" : "opacity-0"}
              />
              {/* The pen */}
              <circle
                r="4.5"
                cx="50"
                cy="76"
                fill="#7c3aed"
                className={phase === "playing" ? "signature-pen" : "opacity-0"}
                style={{ "--pen-distance": "540px" } as React.CSSProperties}
              />
            </svg>

            <div
              className={`mt-2 text-center transition-opacity duration-700 ${
                phase === "playing" || phase === "leaving" ? "opacity-100" : "opacity-0"
              }`}
              style={{ transitionDelay: "2.35s" }}
            >
              <span className="mb-3 block h-px w-16 mx-auto bg-border" aria-hidden="true" />
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.42em] text-muted-foreground">
                {profile.role}
              </p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
