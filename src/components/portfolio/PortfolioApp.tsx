"use client";

/**
 * PortfolioApp — the whole single-page application.
 *
 * Route map (hash-based):
 *   #/                            → Home (all sections)
 *   #/projects                    → Projects grid
 *   #/projects/<slug>             → Dedicated project detail page (template-driven)
 *   anything else                 → Custom 404
 */

import { AnimatePresence, motion } from "framer-motion";
import { getProject } from "@/data/projects";
import { RouterProvider, useRouter } from "@/hooks/use-hash-router";
import { BackToTop } from "./BackToTop";
import { CursorGlow } from "./CursorGlow";
import { DisasterResponseView } from "./disaster/DisasterResponseView";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";
import { SignatureLoader } from "./SignatureLoader";
import { WellnessVisionView } from "./wellness/WellnessVisionView";
import { HomeView } from "./views/HomeView";
import { NotFoundView } from "./views/NotFoundView";
import { ProjectDetailView } from "./views/ProjectDetailView";
import { ProjectsView } from "./views/ProjectsView";

export function PortfolioApp() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}

function Shell() {
  const { path } = useRouter();

  const view = resolveView(path);

  return (
    <div className="flex min-h-svh flex-col">
      {/* Accessibility: skip past navigation */}
      <SkipLink />

      {/* Signature intro (first visit only, reduced-motion aware) */}
      <SignatureLoader />

      {/* Ambient cursor glow (desktop, motion-safe only) */}
      <CursorGlow />

      <Navbar />

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 flex flex-1 flex-col outline-none"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={view.key}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-1 flex-col"
          >
            {view.element}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
}

function resolveView(path: string): { key: string; element: React.ReactNode } {
  if (path === "/" || path === "") {
    return { key: "home", element: <HomeView /> };
  }
  if (path === "/projects") {
    return { key: "projects", element: <ProjectsView /> };
  }
  if (path.startsWith("/projects/")) {
    const slug = path.replace("/projects/", "").replace(/\/$/, "");
    const project = getProject(slug);
    if (project) {
      // Flagship case studies get their own premium views; the rest use the template
      if (slug === "ai-wellnessvision") {
        return { key: `project-${slug}`, element: <WellnessVisionView /> };
      }
      if (slug === "integrated-disaster-response") {
        return { key: `project-${slug}`, element: <DisasterResponseView /> };
      }
      return { key: `project-${slug}`, element: <ProjectDetailView project={project} /> };
    }
    return { key: "not-found", element: <NotFoundView /> };
  }
  return { key: "not-found", element: <NotFoundView /> };
}

function SkipLink() {
  return (
    <a
      href="#main-content"
      onClick={(e) => {
        e.preventDefault();
        const main = document.getElementById("main-content");
        main?.focus();
        main?.scrollIntoView({ behavior: "auto" });
      }}
      className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-primary focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-primary-foreground focus:shadow-lg"
    >
      Skip to main content
    </a>
  );
}
