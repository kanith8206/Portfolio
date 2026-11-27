"use client";

/**
 * Contribution, screenshot gallery, project impact, future scope and the
 * project footer CTA.
 *
 * Honesty guarantees:
 *  - The contribution panel renders real entries from src/data/projects.ts and
 *    shows a clearly-marked reserved placeholder while none are filled in.
 *  - Gallery images are real captures shipped with the project repository.
 *  - Impact statements are design aims, not deployment metrics.
 *  - The Live Demo link renders as a disabled placeholder until a URL exists.
 */

import { ArrowLeft, ArrowRight, ExternalLink, Github, Link2, PenLine, Rocket } from "lucide-react";
import { getProject } from "@/data/projects";
import { useRouter } from "@/hooks/use-hash-router";
import { Reveal } from "../Reveal";
import {
  DR_CTA,
  DR_GALLERY,
  DR_GALLERY_NOTE,
  DR_GITHUB_URL,
  DR_IMPACT,
  DR_IMPACT_NOTE,
  DR_NAME,
  DR_ROADMAP,
} from "./dr-content";
import { DrDisabledLink, DrSection } from "./DrShared";

/* ------------------------------------------------------------------ */
/* My contribution — editable, honest while unfilled                   */
/* ------------------------------------------------------------------ */

export function DrContribution() {
  const project = getProject("integrated-disaster-response");
  const contributions = project?.role ?? [];
  const filled = contributions.filter(
    (item) => !item.startsWith("Individual contribution — to be added")
  );

  return (
    <DrSection
      id="contribution"
      eyebrow="Behind the code"
      title="My role &amp; contribution."
      intro="This section is reserved for individual contribution — what I personally designed, built, and shipped on this project."
    >
      {filled.length > 0 ? (
        <Reveal>
          <ul className="space-y-3" aria-label="Individual contributions">
            {filled.map((item, i) => (
              <li
                key={item}
                className="flex items-start gap-3.5 rounded-2xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-violet-200"
              >
                <span
                  aria-hidden="true"
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-amber-500 text-[0.7rem] font-bold text-white"
                >
                  {i + 1}
                </span>
                <span className="text-[0.9rem] leading-relaxed text-foreground/85">{item}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      ) : (
        <Reveal>
          <div
            role="note"
            aria-label="Individual contribution reserved — to be filled in"
            className="flex flex-col items-start gap-4 rounded-2xl border-2 border-dashed border-violet-300 bg-violet-50/40 p-6 sm:flex-row sm:items-center sm:p-7"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-violet-200 bg-white text-violet-700 shadow-sm">
              <PenLine className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="font-display text-sm font-bold text-foreground">
                Individual contribution — reserved
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                This slot intentionally stays empty until it can be described accurately.
                To fill it in, open{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-[0.78rem] font-semibold text-foreground">
                  src/data/projects.ts
                </code>{" "}
                and edit the{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-[0.78rem] font-semibold text-foreground">
                  role
                </code>{" "}
                list of the{" "}
                <code className="rounded bg-muted px-1.5 py-0.5 text-[0.78rem] font-semibold text-foreground">
                  integrated-disaster-response
                </code>{" "}
                entry — each item renders here as a numbered contribution.
              </p>
            </div>
          </div>
        </Reveal>
      )}
    </DrSection>
  );
}

/* ------------------------------------------------------------------ */
/* Screenshot gallery — real captures from the repository              */
/* ------------------------------------------------------------------ */

export function DrGallery() {
  return (
    <DrSection
      id="gallery"
      eyebrow="Inside the product"
      title="The interfaces, as shipped."
      intro="Four portals across the coordination chain — captured from the running application, not mocked up for the portfolio."
    >
      <div className="grid gap-5 md:grid-cols-2">
        {DR_GALLERY.map((shot, i) => (
          <Reveal key={shot.id} delay={0.05 * (i % 2)} y={26}>
            <figure className="group overflow-hidden rounded-2xl border border-border bg-card shadow-[0_20px_44px_-30px_rgba(28,25,23,0.45)] transition-all hover:-translate-y-1 hover:border-violet-200">
              <div className="overflow-hidden">
                <img
                  src={shot.src}
                  alt={shot.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <figcaption className="border-t border-border px-5 py-4">
                <p className="font-display text-sm font-bold text-foreground">{shot.title}</p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-muted-foreground">
                  {shot.caption}
                </p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.1}>
        <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
          <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          {DR_GALLERY_NOTE}
        </p>
      </Reveal>
    </DrSection>
  );
}

/* ------------------------------------------------------------------ */
/* Project impact — design aims, honestly framed                       */
/* ------------------------------------------------------------------ */

export function DrImpact() {
  return (
    <DrSection
      id="impact"
      eyebrow="Why it matters"
      title="Project impact."
      intro="What the platform is built to change about emergency communication — measured honestly, in goals rather than invented numbers."
    >
      <div className="grid gap-4 md:grid-cols-3">
        {DR_IMPACT.map((item, i) => (
          <Reveal key={item.title} delay={0.06 * i} y={26}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-gradient-to-b from-card to-accent/40 p-6 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.4)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-amber-500 text-white shadow-[0_10px_22px_-10px_rgba(124,58,237,0.7)] transition-transform group-hover:scale-110">
                <item.icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-sm font-bold leading-snug text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 flex-1 text-[0.82rem] leading-relaxed text-muted-foreground">
                {item.text}
              </p>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal delay={0.12}>
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground">{DR_IMPACT_NOTE}</p>
      </Reveal>
    </DrSection>
  );
}

/* ------------------------------------------------------------------ */
/* Future scope                                                        */
/* ------------------------------------------------------------------ */

export function DrRoadmap() {
  return (
    <DrSection
      id="roadmap"
      eyebrow="What's next"
      title="Future scope."
      intro="Each planned direction deepens the same loop — earlier warning, faster classification, wider access, and smarter resource use."
    >
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DR_ROADMAP.map(({ icon: Icon, title, text }, i) => (
          <Reveal key={title} delay={0.05 * (i % 3)} y={26}>
            <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.4)]">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-amber-500 text-white shadow-[0_10px_22px_-10px_rgba(124,58,237,0.7)] transition-transform group-hover:scale-110">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 font-display text-sm font-bold text-foreground">{title}</h3>
              <p className="mt-1.5 flex-1 text-[0.82rem] leading-relaxed text-muted-foreground">
                {text}
              </p>
              <span className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
                <Rocket className="h-3 w-3" aria-hidden="true" />
                Planned direction
              </span>
            </article>
          </Reveal>
        ))}
      </div>
    </DrSection>
  );
}

/* ------------------------------------------------------------------ */
/* Project footer CTA                                                  */
/* ------------------------------------------------------------------ */

export function DrFooterCta() {
  const { navigate } = useRouter();

  return (
    <section aria-label="Project links and navigation" className="scroll-mt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-amber-500 p-7 text-white shadow-[0_36px_70px_-34px_rgba(91,33,182,0.7)] sm:p-10">
          {/* decorative orbs */}
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
          <div aria-hidden="true" className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-amber-300/20 blur-2xl" />

          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
              {DR_NAME}
            </p>
            <h2 className="mt-3 max-w-xl font-display text-2xl font-bold tracking-tight text-balance sm:text-3xl">
              {DR_CTA.title}
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/80">{DR_CTA.text}</p>

            {/* links — GitHub is real; demo stays an honest placeholder */}
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={DR_GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 shadow-lg transition-all hover:-translate-y-0.5"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                View the repository
                <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
              </a>
              <DrDisabledLink icon={Link2} label="Live demo" />
            </div>
            <p className="mt-4 flex items-center gap-1.5 text-[0.72rem] text-white/60">
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
              No deployment URL exists yet, so the live-demo button stays disabled on purpose —
              links are added only when they are real.
            </p>

            <div className="mt-8 flex flex-wrap gap-3 border-t border-white/20 pt-7">
              <button
                type="button"
                onClick={() => navigate("/")}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-violet-700 transition-all hover:-translate-y-0.5 hover:shadow-lg"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                Back to portfolio
              </button>
              <button
                type="button"
                onClick={() => navigate("/projects")}
                className="group inline-flex items-center gap-2 rounded-full border border-white/40 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:bg-white/20"
              >
                Browse all projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
