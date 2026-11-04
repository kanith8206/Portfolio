"use client";

import { Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { useRouter } from "@/hooks/use-hash-router";
import { SocialLinks } from "./SocialLinks";

const FOOTER_NAV: { label: string; type: "section" | "route"; target: string }[] = [
  { label: "Home", type: "section", target: "hero" },
  { label: "About", type: "section", target: "about" },
  { label: "Skills", type: "section", target: "skills" },
  { label: "Projects", type: "section", target: "projects" },
  { label: "Experience", type: "section", target: "experience" },
  { label: "Certifications", type: "section", target: "certifications" },
  { label: "Contact", type: "section", target: "contact" },
];

export function Footer() {
  const { navigate, navigateToSection } = useRouter();
  const year = new Date().getFullYear();

  return (
    <footer className="mt-auto border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          {/* Brand */}
          <div className="max-w-sm">
            <p className="font-signature text-4xl leading-none text-primary">Kishore Kanitkan</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {profile.tagline}
            </p>
            <SocialLinks className="mt-5" />
          </div>

          {/* Navigation */}
          <nav aria-label="Footer">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-10 gap-y-2.5">
              {FOOTER_NAV.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() =>
                      item.type === "route" ? navigate(item.target) : navigateToSection(item.target)
                    }
                    className="text-sm text-muted-foreground transition-colors hover:text-primary"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact quick links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-foreground">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
              <li>
                <a
                  href={profile.phoneHref}
                  className="inline-flex items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {profile.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            © {year} {profile.fullName}. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Designed &amp; built by {profile.shortName}
          </p>
        </div>
      </div>
    </footer>
  );
}
