"use client";

import { BadgeCheck, FileWarning, Link2, ShieldQuestion } from "lucide-react";
import { certifications, type Certification } from "@/data/certifications";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Certifications() {
  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="scroll-mt-24 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Certifications"
          title={
            <>
              Verified <span className="text-primary">learning milestones.</span>
            </>
          }
          description="Courses and credentials I've completed. Certificate previews and verification links are added here only once the real documents are ready."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={0.07 * i} className="h-full">
              <CertificationCard cert={cert} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <p className="mt-8 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
            <ShieldQuestion className="h-3.5 w-3.5" aria-hidden="true" />
            Original certificate files are available on request.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function CertificationCard({ cert }: { cert: Certification }) {
  const hasFile = Boolean(cert.fileUrl);
  const hasCredential = Boolean(cert.credentialUrl);

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.35)] sm:p-7">
      <div className="flex items-start justify-between gap-4">
        {/* Organisation badge */}
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-primary/20 bg-accent font-display text-sm font-bold tracking-wide text-primary">
          {cert.badge}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[0.7rem] font-semibold text-emerald-700">
          <BadgeCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Completed
        </span>
      </div>

      <h3 className="mt-5 font-display text-base font-bold leading-snug text-foreground sm:text-lg">
        {cert.title}
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">Issued by {cert.organisation}</p>

      {/* Credential area — placeholders until real links exist */}
      <div className="mt-auto pt-6">
        <div className="rounded-xl border border-dashed border-border bg-muted/50 p-4">
          {hasFile ? (
            <a
              href={cert.fileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
            >
              View certificate preview
            </a>
          ) : (
            <p className="flex items-center gap-2 text-xs text-muted-foreground">
              <FileWarning className="h-4 w-4 shrink-0" aria-hidden="true" />
              Certificate image / PDF preview — to be added
            </p>
          )}
          <div className="mt-2.5 border-t border-border/60 pt-2.5">
            {hasCredential ? (
              <a
                href={cert.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
                Verify credential
              </a>
            ) : (
              <p className="flex items-center gap-2 text-xs text-muted-foreground">
                <Link2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                Credential verification link — to be added
              </p>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
