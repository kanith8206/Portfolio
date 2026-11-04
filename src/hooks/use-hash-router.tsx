"use client";

/**
 * Lightweight hash-based router.
 *
 * The preview environment exposes only the "/" route, so client-side routes
 * live in the URL hash (e.g. "#/projects/smart-rescue"). This keeps:
 *   - browser back / forward buttons working
 *   - deep links working (#/projects/... opens the right page)
 *   - active navigation states accurate
 * while behaving exactly like a normal multi-page app.
 *
 * The hash is subscribed to via useSyncExternalStore — the idiomatic way to
 * read external state in React.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

interface RouterContextValue {
  /** Current client route, e.g. "/", "/projects", "/projects/smart-rescue" */
  path: string;
  /** Navigate to a route like "/" or "/projects/smart-rescue" */
  navigate: (to: string) => void;
  /** Navigate home (if needed) then smooth-scroll to a section id */
  navigateToSection: (sectionId: string) => void;
}

function getHashPath(): string {
  if (typeof window === "undefined") return "/";
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw || !raw.startsWith("/")) return "/";
  // Normalise trailing slash (but keep "/" itself)
  return raw.length > 1 && raw.endsWith("/") ? raw.slice(0, -1) : raw;
}

function subscribeToHash(onChange: () => void): () => void {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getServerSnapshot(): string {
  return "/";
}

const RouterContext = createContext<RouterContextValue | null>(null);

export function RouterProvider({ children }: { children: ReactNode }) {
  const path = useSyncExternalStore(subscribeToHash, getHashPath, getServerSnapshot);
  const pendingSection = useRef<string | null>(null);

  // Scroll management on every route change (pure external-system side effect)
  useEffect(() => {
    if (pendingSection.current) {
      const id = pendingSection.current;
      pendingSection.current = null;
      // The target view mounts after AnimatePresence's exit animation, so
      // poll until the section element exists (max ~1.4s), then smooth-scroll.
      let tries = 0;
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (tries++ < 60) requestAnimationFrame(tryScroll);
      };
      requestAnimationFrame(tryScroll);
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
  }, [path]);

  const navigate = useCallback((to: string) => {
    const current = getHashPath();
    if (to === current) {
      // Same route — just scroll back to the top
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = to;
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const current = getHashPath();
    if (current !== "/") {
      pendingSection.current = sectionId;
      window.location.hash = "/";
    } else {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate, navigateToSection }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter(): RouterContextValue {
  const ctx = useContext(RouterContext);
  if (!ctx) throw new Error("useRouter must be used within <RouterProvider>");
  return ctx;
}

/**
 * Tracks which home-page section is currently in view (for the nav indicator).
 */
export function useActiveSection(sectionIds: string[], enabled: boolean): string {
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && enabled) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 }
    );
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [sectionIds, enabled]);

  return enabled ? active : "";
}
