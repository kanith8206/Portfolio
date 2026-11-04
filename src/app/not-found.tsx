import Link from "next/link";

/**
 * Custom 404 for direct server paths (e.g. /foo — outside the hash router).
 * In-app unknown hashes are handled by the NotFoundView inside the app shell.
 */
export default function NotFound() {
  return (
    <main className="bg-dot-grid flex min-h-svh flex-col items-center justify-center px-6 text-center">
      <p className="font-signature text-7xl leading-none text-primary">404</p>
      <h1 className="mt-5 font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
        This page wandered off.
      </h1>
      <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist. Head back to the
        portfolio to keep exploring projects, skills, and everything else.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-[0_10px_30px_-10px_rgba(124,58,237,0.55)] transition-all hover:-translate-y-0.5 hover:bg-violet-700"
      >
        ← Back to the portfolio
      </Link>
    </main>
  );
}
