"use client";

/**
 * Architecture & tech stack.
 *
 * Architecture: five-stage pipeline (React → FastAPI → AI/ML → PostgreSQL/Redis
 * → Results & Analytics) with Grad-CAM attached as the explainability component,
 * followed by a numbered end-to-end flow.
 * Stack: technologies grouped into categories, each with a recognisable icon.
 */

import { ArrowDown, ArrowRight, KeyRound, ScanEye } from "lucide-react";
import { getProject } from "@/data/projects";
import { Reveal } from "../Reveal";
import { WV_PIPELINE, WV_TECH } from "./wv-content";
import { WvSection } from "./WvShared";

export function WvTech() {
  const project = getProject("ai-wellnessvision");
  const flow = project?.architecture?.flow ?? [];

  return (
    <>
      {/* ================= ARCHITECTURE ================= */}
      <WvSection
        id="architecture"
        eyebrow="Under the hood"
        title="A five-stage pipeline, end to end."
        intro="Every request travels the same route — capture, secure, infer, persist, explain. Grad-CAM rides alongside the models so no prediction ships without its reasoning."
      >
        {/* ---------- pipeline ---------- */}
        <div className="bg-dot-grid rounded-3xl border border-border bg-muted/40 p-4 sm:p-7">
          <div
            className="mx-auto flex max-w-5xl flex-col gap-2 lg:flex-row lg:items-stretch lg:gap-1.5"
            role="list"
            aria-label="AI WellnessVision architecture pipeline"
          >
            {WV_PIPELINE.map((stage, i) => (
              <div
                key={stage.name}
                role="listitem"
                className="flex min-w-0 flex-col gap-2 lg:flex-1 lg:flex-row lg:items-center"
              >
                <Reveal delay={0.06 * i} className="min-w-0 flex-1">
                  <div className="group h-full rounded-2xl border border-border bg-card p-4 shadow-[0_14px_34px_-24px_rgba(28,25,23,0.4)] transition-all hover:-translate-y-1 hover:border-violet-200">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${stage.iconWrap}`}
                    >
                      <stage.icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-3 flex items-center gap-1.5 font-display text-sm font-bold text-foreground">
                      {stage.name}
                      {stage.role.includes("JWT") && (
                        <span
                          title="JWT-secured"
                          className="inline-flex h-5 items-center gap-0.5 rounded bg-violet-100 px-1.5 text-[0.58rem] font-bold text-violet-700"
                        >
                          <KeyRound className="h-2.5 w-2.5" aria-hidden="true" />
                          JWT
                        </span>
                      )}
                    </h3>
                    <p className="mt-0.5 text-[0.66rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      {stage.role}
                    </p>
                    <ul className="mt-3 space-y-1.5" aria-label={`${stage.name} responsibilities`}>
                      {stage.nodes.map((node) => (
                        <li
                          key={node}
                          className="flex items-center gap-1.5 text-[0.72rem] font-medium text-foreground/75"
                        >
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 shrink-0 rounded-full bg-violet-400"
                          />
                          {node}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                {/* connector */}
                {i < WV_PIPELINE.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="flex shrink-0 justify-center py-0.5 lg:py-0"
                  >
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-violet-200 bg-white text-violet-600 shadow-sm lg:h-6 lg:w-6">
                      <ArrowDown className="h-3.5 w-3.5 lg:hidden" />
                      <ArrowRight className="hidden h-3.5 w-3.5 lg:block" />
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* ---------- Grad-CAM explainability callout ---------- */}
          <Reveal delay={0.15}>
            <div className="relative mx-auto mt-6 max-w-3xl">
              {/* dashed connector up to the pipeline */}
              <div
                aria-hidden="true"
                className="absolute -top-7 left-1/2 hidden h-7 w-px border-l border-dashed border-violet-300 sm:block"
              />
              <div className="rounded-2xl border border-dashed border-violet-300 bg-gradient-to-r from-violet-50/80 via-white to-sky-50/70 p-5 sm:p-6">
                <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
                  {/* stylised attention map */}
                  <div
                    aria-hidden="true"
                    className="relative flex h-16 w-28 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-slate-900"
                  >
                    <span className="absolute h-9 w-9 rounded-full bg-violet-500/70 blur-md" />
                    <span className="absolute left-6 h-6 w-6 rounded-full bg-cyan-400/60 blur-sm" />
                    <span className="absolute right-5 top-2 h-5 w-5 rounded-full bg-fuchsia-400/50 blur-sm" />
                    <span className="relative text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-white/90">
                      attention
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                      <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-violet-600 text-white">
                        <ScanEye className="h-4 w-4" aria-hidden="true" />
                      </span>
                      Explainability component — Grad-CAM
                    </h3>
                    <p className="mt-1.5 text-[0.83rem] leading-relaxed text-muted-foreground">
                      Attached to the AI/ML stage: Grad-CAM overlays the regions that drove
                      each prediction, so skin and eye analyses arrive with their reasoning
                      visible — attention maps (stylised above) ship beside results in the
                      product surface.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          <p className="mt-5 text-center text-[0.7rem] text-muted-foreground">
            High-level architecture — each stage communicates with its neighbours.
          </p>
        </div>

        {/* ---------- end-to-end flow ---------- */}
        {flow.length > 0 && (
          <Reveal delay={0.1}>
            <h3 className="mt-10 font-display text-sm font-bold uppercase tracking-[0.14em] text-foreground">
              How a request flows
            </h3>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2" aria-label="End-to-end request flow">
              {flow.map((step, i) => (
                <li
                  key={step}
                  className="flex items-start gap-3.5 rounded-2xl border border-border bg-card px-4 py-3.5 transition-colors hover:border-violet-200"
                >
                  <span
                    aria-hidden="true"
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-600 to-sky-500 text-[0.7rem] font-bold text-white shadow-[0_8px_16px_-8px_rgba(124,58,237,0.7)]"
                  >
                    {i + 1}
                  </span>
                  <span className="text-[0.85rem] leading-relaxed text-foreground/85">{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>
        )}
      </WvSection>

      {/* ================= TECH STACK ================= */}
      <WvSection
        id="stack"
        eyebrow="Built with"
        title="The technology stack."
        intro="Chosen for a health-grade balance: fast iteration on the front end, research-grade modelling, and data infrastructure that stays responsive under weak networks."
      >
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {WV_TECH.map((category, i) => (
            <Reveal key={category.name} delay={0.06 * i} y={26}>
              <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-violet-200 hover:shadow-[0_22px_44px_-28px_rgba(124,58,237,0.4)]">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-600 to-sky-500 text-white shadow-[0_10px_22px_-10px_rgba(124,58,237,0.7)]">
                    <category.icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-foreground">
                      {category.name}
                    </h3>
                    <p className="text-[0.66rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                      {category.role}
                    </p>
                  </div>
                </div>

                <ul className="mt-4 flex-1 space-y-2" aria-label={`${category.name} technologies`}>
                  {category.items.map((item) => (
                    <li
                      key={item.name}
                      className="group/item flex items-center gap-3 rounded-xl border border-border bg-background px-3 py-2.5 transition-colors hover:border-violet-200 hover:bg-violet-50/50"
                    >
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-transform group-hover/item:scale-110">
                        <item.icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-[0.82rem] font-semibold text-foreground">
                          {item.name}
                        </p>
                        <p className="truncate text-[0.7rem] text-muted-foreground">{item.note}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </WvSection>
    </>
  );
}
