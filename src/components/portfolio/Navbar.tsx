import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { navSections, profile } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  // Highlight the section currently on screen.
  useEffect(() => {
    const els = navSections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const el of els) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3">
      <nav
        aria-label="Main"
        className="glass mx-auto flex max-w-7xl items-center justify-between gap-4 rounded-2xl px-4 py-2.5"
      >
        <a href="#home" className="font-display text-lg font-bold" aria-label="Sneha Sharma — home">
          <span className="text-gradient">SS</span>
          <span className="text-cyan">.</span>
        </a>

        <ul className="hidden items-center gap-1 xl:flex">
          {navSections.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                aria-current={active === s.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-sm transition-colors",
                  active === s.id
                    ? "bg-accent text-foreground shadow-glow-cyan"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={profile.resumeUrl}
            download
            className="bg-brand hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-glow sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {open ? (
        <div id="mobile-menu" className="glass mx-auto mt-2 max-w-7xl rounded-2xl p-3 xl:hidden">
          <ul className="grid gap-1 sm:grid-cols-2">
            {navSections.map((s) => (
              <li key={s.id}>
                <a
                  href={`#${s.id}`}
                  onClick={() => setOpen(false)}
                  aria-current={active === s.id ? "true" : undefined}
                  className={cn(
                    "block rounded-xl px-4 py-2.5 text-sm",
                    active === s.id ? "bg-accent text-foreground" : "text-muted-foreground",
                  )}
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={profile.resumeUrl}
            download
            className="bg-brand mt-3 flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground sm:hidden"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </a>
        </div>
      ) : null}
    </header>
  );
}
