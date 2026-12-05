import { Link } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { useProgress } from "@/lib/progress";
import { cn } from "@/lib/utils";

const LINKS = [
  { to: "/", label: "Corso" },
  { to: "/parole", label: "Parole" },
  { to: "/frasi", label: "Frasi" },
  { to: "/pratica", label: "Pratica" },
] as const;

export function Shell({ children }: { children: ReactNode }) {
  const slow = useProgress((state) => state.slow);
  const setSlow = useProgress((state) => state.setSlow);

  useEffect(() => {
    void useProgress.persist.rehydrate();
  }, []);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-20 border-b border-line bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-5xl items-center gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="min-w-0 leading-tight">
            <span className="block font-display text-xl font-semibold tracking-tight text-ink">
              Quaderno
            </span>
            <span className="block text-xs font-semibold tracking-wide text-terra uppercase">
              Italiano
            </span>
          </Link>
          <nav className="ml-auto flex items-center gap-1 overflow-x-auto" aria-label="Course">
            {LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="rounded-full px-3 py-2 text-sm font-semibold text-muted"
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "bg-ink text-paper" }}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <button
            type="button"
            aria-pressed={slow}
            onClick={() => setSlow(!slow)}
            className={cn(
              "shrink-0 rounded-full border px-3 py-2 text-sm font-semibold",
              slow
                ? "border-olive bg-olive text-paper"
                : "border-line bg-card text-ink",
            )}
          >
            {slow ? "Lento" : "Normale"}
          </button>
        </div>
      </header>
      <main className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-8">{children}</main>
    </div>
  );
}
