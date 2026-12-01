"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";
import { useActiveSection, useRouter } from "@/hooks/use-hash-router";
import { cn } from "@/lib/utils";

interface NavItem {
  label: string;
  type: "section" | "route";
  target: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Home", type: "section", target: "hero" },
  { label: "About", type: "section", target: "about" },
  { label: "Skills", type: "section", target: "skills" },
  { label: "Projects", type: "section", target: "projects" },
  { label: "Experience", type: "section", target: "experience" },
  { label: "Certifications", type: "section", target: "certifications" },
  { label: "Contact", type: "section", target: "contact" },
];

const SECTION_IDS = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "certifications",
  "contact",
];

export function Navbar() {
  const { path, navigate, navigateToSection } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(SECTION_IDS, path === "/");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu when a link/logo is used (see handlers below)
  // Escape closes the mobile menu
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  const isActive = (item: NavItem) => {
    // Projects stays highlighted on the dedicated projects pages too
    if (item.target === "projects") {
      return (
        path.startsWith("/projects") ||
        (path === "/" && activeSection === "projects")
      );
    }
    if (item.type === "route") return path.startsWith(item.target);
    if (path !== "/") return false;
    if (item.target === "hero") return activeSection === "" || activeSection === "hero";
    return activeSection === item.target;
  };

  const handleNavigate = (item: NavItem) => {
    setMenuOpen(false);
    if (item.type === "route") {
      navigate(item.target);
    } else {
      navigateToSection(item.target);
    }
  };

  /*
   * The hero is a deep black stage (black-and-white light tunnel), so
   * while the navbar floats over it un-scrolled it flips to a light-on-
   * dark treatment; everywhere else it keeps the light theme.
   */
  const overHero = path === "/" && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-border/80 bg-background/85 shadow-[0_1px_24px_-12px_rgba(28,25,23,0.18)] backdrop-blur-xl"
          : "bg-transparent"
      )}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 md:h-[4.5rem] lg:px-8"
      >
        {/* Logo */}
        <button
          type="button"
          onClick={() => {
            setMenuOpen(false);
            if (path === "/") {
              window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
              navigate("/");
            }
          }}
          className="group flex items-center gap-2.5"
          aria-label="Kishore Kanitkan — back to top"
        >
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-xl border font-signature text-xl leading-none shadow-sm transition-transform group-hover:-rotate-3",
              overHero
                ? "border-white/25 bg-white/10 text-white"
                : "border-primary/25 bg-white text-primary"
            )}
          >
            KK
          </span>
          <span
            className={cn(
              "hidden font-display text-sm font-semibold tracking-tight sm:block",
              overHero ? "text-white" : "text-foreground"
            )}
          >
            Kishore Kanitkan
            <span
              className={cn(
                "block text-[0.62rem] font-medium uppercase tracking-[0.2em]",
                overHero ? "text-white/60" : "text-muted-foreground"
              )}
            >
              AI &amp; Full-Stack Dev
            </span>
          </span>
        </button>

        {/* Desktop links */}
        <ul className="hidden items-center gap-0.5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item);
            return (
              <li key={item.label}>
                <button
                  type="button"
                  onClick={() => handleNavigate(item)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2 text-[0.83rem] font-medium transition-colors",
                    active
                      ? overHero
                        ? "text-white"
                        : "text-foreground"
                      : overHero
                        ? "text-white/60 hover:text-white"
                        : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  {item.label}
                  {active && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className={cn(
                        "absolute inset-0 -z-10 rounded-full",
                        overHero ? "bg-white/10" : "bg-accent"
                      )}
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumePath}
            download
            className={cn(
              "hidden items-center gap-2 rounded-full border px-4 py-2 text-[0.83rem] font-medium shadow-sm transition-all hover:-translate-y-px sm:inline-flex",
              overHero
                ? "border-white/20 bg-white/5 text-white hover:border-white/50 hover:bg-white/10"
                : "border-border bg-card text-foreground hover:border-primary/40 hover:text-primary"
            )}
            aria-label="Download resume PDF"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Resume
          </a>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "flex h-10 w-10 items-center justify-center rounded-full border lg:hidden",
              overHero
                ? "border-white/20 bg-white/10 text-white"
                : "border-border bg-card text-foreground"
            )}
          >
            {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-border bg-background/95 backdrop-blur-xl lg:hidden"
          >
            <ul className="space-y-1 px-4 py-4">
              {NAV_ITEMS.map((item, i) => {
                const active = isActive(item);
                return (
                  <motion.li
                    key={item.label}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.04 * i }}
                  >
                    <button
                      type="button"
                      onClick={() => handleNavigate(item)}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-[0.95rem] font-medium transition-colors",
                        active
                          ? "bg-accent text-accent-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {item.label}
                      {active && (
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" aria-hidden="true" />
                      )}
                    </button>
                  </motion.li>
                );
              })}
              <li className="pt-2">
                <a
                  href={profile.resumePath}
                  download
                  className="flex items-center justify-center gap-2 rounded-xl border border-primary/30 bg-accent px-4 py-3 text-[0.95rem] font-medium text-primary"
                  aria-label="Download resume PDF"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
