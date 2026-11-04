"use client";

import { Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

/**
 * GitHub / LinkedIn buttons. Real URLs are read from src/data/profile.ts —
 * until they are added there, the buttons render in a graceful disabled
 * state instead of pointing at an invented link.
 */
export function SocialLinks({ className, iconClassName }: SocialLinksProps) {
  const items = [
    {
      key: "github",
      label: "GitHub",
      url: profile.github,
      Icon: Github,
      missing: "GitHub profile link — add it in src/data/profile.ts",
    },
    {
      key: "linkedin",
      label: "LinkedIn",
      url: profile.linkedin,
      Icon: Linkedin,
      missing: "LinkedIn profile link — add it in src/data/profile.ts",
    },
  ];

  return (
    <div className={cn("flex items-center gap-2", className)}>
      {items.map(({ key, label, url, Icon, missing }) =>
        url ? (
          <a
            key={key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${label} profile (opens in a new tab)`}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary",
              iconClassName
            )}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </a>
        ) : (
          <span
            key={key}
            role="img"
            aria-label={`${label} (link to be added)`}
            title={missing}
            className={cn(
              "flex h-10 w-10 cursor-not-allowed items-center justify-center rounded-full border border-dashed border-border text-muted-foreground/50",
              iconClassName
            )}
          >
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </span>
        )
      )}
    </div>
  );
}
