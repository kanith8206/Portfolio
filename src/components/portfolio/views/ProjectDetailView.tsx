"use client";

/**
 * Reusable project detail template.
 * Any project added to src/data/projects.ts automatically renders here at
 * #/projects/<slug> — no new page code needed.
 */

import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  Flag,
  Github,
  ImageOff,
  Images,
  Info,
  Layers,
  Lightbulb,
  Link2,
  ListChecks,
  Network,
  Rocket,
  UserCheck,
} from "lucide-react";
import { useEffect } from "react";
import {
  getNextProject,
  type Project,
  type ProjectLink,
} from "@/data/projects";
import { useActiveSection, useRouter } from "@/hooks/use-hash-router";
import { cn } from "@/lib/utils";
import { ArchitectureDiagram } from "../ArchitectureDiagram";
import { Reveal } from "../Reveal";
import { ProjectGallerySection } from "../gallery/ProjectGallery";

const SECTION_ICONS = {
  overview: Info,
  problem: AlertTriangle,
  solution: Lightbulb,
  features: ListChecks,
  architecture: Network,
  stack: Layers,
  role: UserCheck,
  challenges: Flag,
  future: Rocket,
} as const;

const SECTION_LABELS: Record<string, string> = {
  overview: "Overview",
  problem: "Problem Statement",
  solution: "Proposed Solution",
  features: "Key Features",
  architecture: "System Architecture",
  stack: "Technology Stack",
  role: "My Role & Contributions",
  challenges: "Challenges Faced",
  future: "Future Improvements",
  screenshots: "Screenshots",
};

// Module-level constant so the IntersectionObserver subscription stays stable
const SECTION_IDS = Object.keys(SECTION_LABELS);

export function ProjectDetailView({ project }: { project: Project }) {
  const { navigate } = useRouter();
  const next = getNextProject(project.slug);

  // Scrollspy for the sticky section nav — the screenshots anchor doubles as
  // the visual project gallery when the project provides one.
  const active = useActiveSection(SECTION_IDS, true);
  const labels: Record<string, string> = {
    ...SECTION_LABELS,
    screenshots: project.gallery ? "Project Gallery" : SECTION_LABELS.screenshots,
  };

  useEffect(() => {
    document.title = `${project.title} — Projects`;
    return () => {
      document.title = "M. Kishore Kanitkan — AI & Full-Stack Developer";
    };
  }, [project.title]);

  return (
    <div className="min-h-screen pb-24 pt-28 md:pt-36">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <Reveal>
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="group inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            All projects
          </button>
        </Reveal>

        {/* Header */}
        <Reveal delay={0.05}>
          <header className="mt-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-accent px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent-foreground">
              {project.category}
            </span>
            <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight text-foreground text-balance sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted-foreground md:text-lg">
              {project.shortDescription}
            </p>
            {/* Primary links — visible without scrolling */}
            <ProjectLinkButtons links={project.links} className="mt-6" />
          </header>
        </Reveal>

        {/* Meta strip */}
        <Reveal delay={0.1}>
          <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            <MetaCell label="Year" value={project.year} />
            <MetaCell label="Status" value={project.status} />
            <MetaCell label="Category" value={project.category} />
            <MetaCell
              label="Links"
              value={
                project.links.github || project.links.demo
                  ? "Demo & GitHub above"
                  : "To be added"
              }
            />
          </dl>
        </Reveal>

        {/* Hero image */}
        <Reveal delay={0.14}>
          <figure className="mt-8 overflow-hidden rounded-2xl border border-border bg-card shadow-[0_28px_60px_-32px_rgba(28,25,23,0.3)]">
            <img
              src={project.thumbnail}
              alt={project.thumbnailAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[21/9] w-full object-cover"
            />
            <figcaption className="border-t border-border px-5 py-3 text-xs text-muted-foreground">
              Project artwork — abstract illustration of {project.title}.
            </figcaption>
          </figure>
        </Reveal>

        {/* Content: sticky nav + sections */}
        <div className="mt-12 grid gap-10 lg:grid-cols-[210px_1fr] lg:gap-14">
          {/* Sticky section nav */}
          <nav
            aria-label="On this page"
            className="hidden self-start lg:sticky lg:top-28 lg:block"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              On this page
            </p>
            <ul className="mt-4 space-y-1">
              {SECTION_IDS.map((id) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById(id)
                        ?.scrollIntoView({ behavior: "smooth", block: "start" });
                    }}
                    aria-current={active === id ? "true" : undefined}
                    className={`block rounded-lg px-3 py-1.5 text-[0.82rem] transition-colors ${
                      active === id
                        ? "bg-accent font-semibold text-accent-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    {labels[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Sections */}
          <div className="min-w-0 space-y-12">
            <TextSection id="overview" Icon={SECTION_ICONS.overview} title="Project Overview">
              <p>{project.overview}</p>
            </TextSection>

            <TextSection id="problem" Icon={SECTION_ICONS.problem} title="Problem Statement" tone="rose">
              <p>{project.problem}</p>
            </TextSection>

            <TextSection id="solution" Icon={SECTION_ICONS.solution} title="Proposed Solution" tone="violet">
              <p>{project.solution}</p>
            </TextSection>

            <TextSection id="features" Icon={SECTION_ICONS.features} title="Key Features">
              <div className="grid gap-4 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <div
                    key={feature.title}
                    className="rounded-xl border border-border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-primary/30"
                  >
                    <h4 className="flex items-center gap-2 font-display text-sm font-bold text-foreground">
                      <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                      {feature.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {feature.description}
                    </p>
                  </div>
                ))}
              </div>
            </TextSection>

            <TextSection
              id="architecture"
              Icon={SECTION_ICONS.architecture}
              title="System Architecture"
            >
              {project.architecture ? (
                <ArchitectureDiagram architecture={project.architecture} />
              ) : (
                <p className="text-sm text-muted-foreground">
                  Architecture notes for this project are being written and will
                  appear here.
                </p>
              )}
            </TextSection>

            <TextSection id="stack" Icon={SECTION_ICONS.stack} title="Technology Stack">
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs text-muted-foreground">
                Full stack details are added here as they&apos;re finalised.
              </p>
            </TextSection>

            <ListSection
              id="role"
              Icon={SECTION_ICONS.role}
              title="My Role & Contributions"
              items={project.role}
              markerColor="bg-primary"
            />

            <ListSection
              id="challenges"
              Icon={SECTION_ICONS.challenges}
              title="Challenges Faced"
              items={project.challenges}
              markerColor="bg-amber-500"
            />

            <ListSection
              id="future"
              Icon={SECTION_ICONS.future}
              title="Future Improvements"
              items={project.future}
              markerColor="bg-emerald-500"
            />

            {/* Visual project gallery / screenshots */}
            <section id="screenshots" aria-label={labels.screenshots} className="scroll-mt-28">
              <Reveal>
                <SectionTitle
                  Icon={project.gallery ? Images : ImageOff}
                  title={labels.screenshots}
                />
              </Reveal>
              {project.gallery ? (
                <div className="mt-7">
                  <ProjectGallerySection gallery={project.gallery} />
                </div>
              ) : (
                <>
                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    {[1, 2].map((n) => (
                      <div
                        key={n}
                        className="flex aspect-video flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border bg-muted/40 text-center"
                      >
                        <ImageOff className="h-6 w-6 text-muted-foreground/50" aria-hidden="true" />
                        <p className="px-6 text-xs text-muted-foreground">
                          Screenshot {n} — will be added here
                        </p>
                      </div>
                    ))}
                  </div>
                  <p className="mt-3 text-xs text-muted-foreground">
                    Real screenshots are placed in{" "}
                    <code className="rounded bg-muted px-1 py-0.5">public/projects/</code> and
                    referenced from <code className="rounded bg-muted px-1 py-0.5">src/data/projects.ts</code>.
                  </p>
                </>
              )}
            </section>

            {/* Links */}
            <section aria-label="Project links" className="rounded-2xl border border-border bg-card p-6 sm:p-7">
              <h3 className="font-display text-base font-bold text-foreground">Project links</h3>
              <ProjectLinkButtons links={project.links} className="mt-4" />
              <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                Links appear here once the repository / deployment is finalised — nothing is
                invented in the meantime.
              </p>
            </section>

            {/* Next project */}
            {next && (
              <Reveal>
                <a
                  href={`#/projects/${next.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-primary/25 bg-gradient-to-r from-accent via-white to-white p-6 transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.45)] sm:p-7"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
                      Next project
                    </p>
                    <p className="mt-1.5 font-display text-lg font-bold text-foreground group-hover:text-primary sm:text-xl">
                      {next.title}
                    </p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform group-hover:translate-x-1.5">
                    <ArrowRight className="h-5 w-5" aria-hidden="true" />
                  </span>
                </a>
              </Reveal>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- building blocks ---------- */

/**
 * Demo + GitHub buttons. When a link is missing it renders as an honest,
 * disabled placeholder — never a fabricated URL.
 */
function ProjectLinkButtons({
  links,
  className,
}: {
  links: ProjectLink;
  className?: string;
}) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      {links.demo ? (
        <a
          href={links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_28px_-12px_rgba(124,58,237,0.6)] transition-all hover:-translate-y-0.5 hover:bg-violet-700"
        >
          <Link2 className="h-4 w-4" aria-hidden="true" />
          Live demo
          <ExternalLink className="h-3 w-3 opacity-70" aria-hidden="true" />
        </a>
      ) : (
        <span
          title="Live demo link — to be added"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 text-sm font-medium text-muted-foreground/60"
        >
          <Link2 className="h-4 w-4" aria-hidden="true" />
          Live demo — link to be added
        </span>
      )}
      {links.github ? (
        <a
          href={links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-5 py-2.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          View on GitHub
          <ExternalLink className="h-3 w-3 opacity-60" aria-hidden="true" />
        </a>
      ) : (
        <span
          title="GitHub repository link — to be added"
          className="inline-flex cursor-not-allowed items-center gap-2 rounded-full border border-dashed border-border px-5 py-2.5 text-sm font-medium text-muted-foreground/60"
        >
          <Github className="h-4 w-4" aria-hidden="true" />
          GitHub — link to be added
        </span>
      )}
    </div>
  );
}

function MetaCell({ label, value }: { label: string; value: string }) {
  return (
    <div className="bg-card px-5 py-4">
      <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-semibold text-foreground">{value}</dd>
    </div>
  );
}

function SectionTitle({
  Icon,
  title,
}: {
  Icon: typeof Info;
  title: string;
}) {
  return (
    <h2 className="flex items-center gap-2.5 font-display text-xl font-bold text-foreground">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-primary">
        <Icon className="h-4 w-4" aria-hidden="true" />
      </span>
      {title}
    </h2>
  );
}

function TextSection({
  id,
  Icon,
  title,
  children,
  tone = "stone",
}: {
  id: string;
  Icon: typeof Info;
  title: string;
  children: React.ReactNode;
  tone?: "stone" | "rose" | "violet";
}) {
  const toneClass =
    tone === "rose"
      ? "border-rose-100 bg-rose-50/60"
      : tone === "violet"
        ? "border-primary/20 bg-accent/70"
        : "";
  return (
    <section id={id} aria-label={title} className="scroll-mt-28">
      <Reveal>
        <div className={toneClass ? `rounded-2xl border p-6 sm:p-7 ${toneClass}` : ""}>
          <SectionTitle Icon={Icon} title={title} />
          <div className="mt-4 text-[0.95rem] leading-relaxed text-foreground/85">
            {children}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function ListSection({
  id,
  Icon,
  title,
  items,
  markerColor,
}: {
  id: string;
  Icon: typeof Info;
  title: string;
  items: string[];
  markerColor: string;
}) {
  return (
    <section id={id} aria-label={title} className="scroll-mt-28">
      <Reveal>
        <SectionTitle Icon={Icon} title={title} />
        <ul className="mt-4 space-y-3">
          {items.map((item, i) => (
            <motion.li
              key={item}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="flex items-start gap-3 text-[0.95rem] leading-relaxed text-foreground/85"
            >
              <span
                aria-hidden="true"
                className={`mt-2 h-2 w-2 shrink-0 rounded-full ${markerColor}`}
              />
              {item}
            </motion.li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}
