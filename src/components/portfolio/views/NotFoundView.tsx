"use client";

import { Compass, Home } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "@/hooks/use-hash-router";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

export function NotFoundView() {
  const { navigate } = useRouter();

  useEffect(() => {
    document.title = "Page not found — Kishore Kanitkan";
    return () => {
      document.title = "M. Kishore Kanitkan — AI & Full-Stack Developer";
    };
  }, []);

  return (
    <div className="bg-dot-grid flex flex-1 flex-col items-center justify-center px-4 py-24 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="font-signature text-7xl text-primary sm:text-8xl">Lost?</p>
        <h1 className="mt-6 font-display text-2xl font-bold text-foreground sm:text-3xl">
          This page hasn&apos;t been built yet.
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
          The route you followed doesn&apos;t exist on {profile.shortName}&apos;s portfolio.
          Let&apos;s get you back somewhere familiar.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:bg-violet-700"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to home
          </button>
          <button
            type="button"
            onClick={() => navigate("/projects")}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:text-primary"
          >
            <Compass className="h-4 w-4" aria-hidden="true" />
            Browse projects
          </button>
        </div>
      </motion.div>
    </div>
  );
}
