"use client";

/**
 * Premium visual project gallery for the Smart Rescue Coordination
 * Platform details page.
 *
 * Six showcase bands (illustrative UI mockups, clearly labelled) with:
 *  - hover zoom on every preview
 *  - lightbox enlargement with keyboard navigation and captions
 *  - scroll-reveal animations via the shared Reveal primitive
 *
 * The mockups are illustrative designs inspired by the repository's
 * documented features — they are never presented as real screenshots.
 */

import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Info,
  Maximize2,
  Monitor,
  Smartphone,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { ProjectGallery, ProjectGalleryItem } from "@/data/projects";
import { Reveal } from "../Reveal";
import { MockupSurface } from "./mockups";

export function ProjectGallerySection({ gallery }: { gallery: ProjectGallery }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const close = useCallback(() => setOpenIndex(null), []);
  const navigate = useCallback(
    (dir: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + dir + gallery.items.length) % gallery.items.length;
      });
    },
    [gallery.items.length]
  );

  /* Keyboard navigation + body scroll lock while the lightbox is open */
  useEffect(() => {
    if (openIndex === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
      else if (event.key === "ArrowRight") navigate(1);
      else if (event.key === "ArrowLeft") navigate(-1);
    };
    window.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex, close, navigate]);

  return (
    <div>
      {/* Section header — the section title itself is rendered by the detail
          page template; this adds the intro + honesty note */}
      <Reveal>
        <p className="max-w-3xl text-[0.95rem] leading-relaxed text-foreground/85">{gallery.intro}</p>
        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-200/80 bg-amber-50/80 px-4 py-3">
          <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" aria-hidden="true" />
          <p className="text-xs leading-relaxed text-amber-900">{gallery.note}</p>
        </div>
      </Reveal>

      {/* Showcase bands */}
      <div className="mt-9 space-y-12 md:space-y-14">
        {gallery.items.map((item, index) => (
          <Reveal key={item.id} delay={0.04}>
            <GalleryBand item={item} index={index} onOpen={() => setOpenIndex(index)} />
          </Reveal>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {openIndex !== null && (
          <LightboxDialog
            gallery={gallery}
            index={openIndex}
            onClose={close}
            onNavigate={navigate}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

/* ---------- one showcase band: framed mockup + caption below ---------- */

function GalleryBand({
  item,
  index,
  onOpen,
}: {
  item: ProjectGalleryItem;
  index: number;
  onOpen: () => void;
}) {
  const isMobile = item.frame === "mobile";
  /* Hover/focus state drives the zoom + "Enlarge" affordance (keyboard-friendly) */
  const [zoomed, setZoomed] = useState(false);

  return (
    <figure>
      <div className="relative rounded-3xl border border-border bg-gradient-to-b from-muted/70 to-card p-4 shadow-[0_30px_70px_-48px_rgba(28,25,23,0.5)] sm:p-8">
        <button
          type="button"
          onClick={onOpen}
          onMouseEnter={() => setZoomed(true)}
          onMouseLeave={() => setZoomed(false)}
          onFocus={() => setZoomed(true)}
          onBlur={() => setZoomed(false)}
          aria-label={`Enlarge preview: ${item.title}`}
          className="group mx-auto block w-full rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-primary/60"
        >
          <span
            className="mx-auto block w-full"
            style={{ maxWidth: isMobile ? 300 : undefined }}
          >
            {/* The item id doubles as the mockup registry key */}
            <MockupSurface mockup={item.id} zoom={zoomed} />
          </span>

          {/* Hover affordance — "Enlarge" pill above the zooming mockup */}
          <span
            className={`pointer-events-none absolute inset-0 hidden items-center justify-center rounded-2xl transition-all duration-300 sm:flex ${
              zoomed ? "bg-stone-950/20 opacity-100" : "bg-stone-950/0 opacity-0"
            }`}
          >
            <span
              className={`inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-semibold text-stone-900 shadow-lg transition-transform duration-300 ${
                zoomed ? "translate-y-0" : "translate-y-1.5"
              }`}
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              Enlarge
            </span>
          </span>
        </button>
      </div>

      {/* Caption + feature description (below the image) */}
      <figcaption className="mt-5 px-1 sm:px-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <span className="font-display text-sm font-bold tracking-wide text-primary">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-base font-bold text-foreground sm:text-lg">{item.title}</h3>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/70 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
            {isMobile ? (
              <Smartphone className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Monitor className="h-3 w-3" aria-hidden="true" />
            )}
            {isMobile ? "Mobile interface" : "Desktop dashboard"}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-800">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Illustrative mockup
          </span>
        </div>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-muted-foreground">{item.description}</p>
        <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Related features">
          {item.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-primary/15 bg-accent/70 px-2.5 py-0.5 text-[11px] font-medium text-accent-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}

/* ---------- lightbox ---------- */

/* Hydration flag for the portal — stable, no cascading renders */
const subscribeNoop = () => () => {};
const getMountedSnapshot = () => true;
const getMountedServerSnapshot = () => false;

function LightboxDialog({
  gallery,
  index,
  onClose,
  onNavigate,
}: {
  gallery: ProjectGallery;
  index: number;
  onClose: () => void;
  onNavigate: (dir: 1 | -1) => void;
}) {
  const item = gallery.items[index];
  const isDesktop = item.frame === "desktop";
  const closeRef = useRef<HTMLButtonElement>(null);
  /* Hydration-safe mounted flag (portal needs document.body to exist) */
  const mounted = useSyncExternalStore(
    subscribeNoop,
    getMountedSnapshot,
    getMountedServerSnapshot
  );

  /* Move focus into the dialog when it opens */
  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  const width = isDesktop
    ? "min(94vw, 1180px, calc(76dvh * 1.6))"
    : "min(88vw, 400px, calc((100dvh - 200px) * 0.5))";

  if (!mounted || typeof document === "undefined" || !document.body) return null;

  /*
   * Rendered through a portal so the lightbox escapes the detail page's
   * stacking context (otherwise the fixed navbar paints above the backdrop).
   * It only mounts on user interaction, so client-side portals are safe.
   */
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[130] flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — enlarged preview`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-stone-950/90 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Close */}
      <button
        ref={closeRef}
        type="button"
        onClick={onClose}
        aria-label="Close preview"
        className="absolute right-4 top-4 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
      >
        <X className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Stage */}
      <div
        className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-6 pb-14 pt-12 sm:px-20"
        onClick={onClose}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={item.id}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-full"
            style={{ width }}
            onClick={(event) => event.stopPropagation()}
          >
            <MockupSurface mockup={item.id} />

            {/* Caption inside the lightbox */}
            <div className="mt-3 text-center">
              <p className="font-display text-base font-bold text-white sm:text-lg">{item.title}</p>
              <p className="mx-auto mt-1.5 hidden max-w-2xl text-xs leading-relaxed text-white/60 sm:[display:-webkit-box] sm:[-webkit-box-orient:vertical] sm:[-webkit-line-clamp:2] sm:overflow-hidden">
                {item.description}
              </p>
              <p className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-medium text-white/70">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                Illustrative UI mockup — not a real screenshot
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Prev / next */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate(-1);
        }}
        aria-label="Previous preview"
        className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none sm:left-6"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNavigate(1);
        }}
        aria-label="Next preview"
        className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none sm:right-6"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Counter */}
      <p className="absolute bottom-5 right-6 z-20 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-medium tabular-nums text-white/80">
        {index + 1} / {gallery.items.length}
      </p>
    </motion.div>,
    document.body
  );
}
