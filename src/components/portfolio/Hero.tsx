import { ArrowUpRight, Download, Mail, Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";

import portrait from "@/assets/sneha-sharma-portrait.webp.asset.json";
import { profile } from "@/data/portfolio";

import { NeuralBackground } from "./Background";
import { GithubIcon, LinkedinIcon } from "./icons";
import { usePrefersReducedMotion } from "./motion";

/** Types and erases each role in turn. Stops for reduced motion or when paused. */
function TypedRoles() {
  const roles = profile.roles;
  const reduced = usePrefersReducedMotion();
  const [paused, setPaused] = useState(false);
  const [index, setIndex] = useState(0);
  const [len, setLen] = useState((roles[0] ?? "").length);
  const [deleting, setDeleting] = useState(false);
  const role = roles[index] ?? "";
  const still = paused || reduced;

  useEffect(() => {
    if (still) return;
    let delay = deleting ? 35 : 70;
    if (!deleting && len === role.length) delay = 1800;
    const t = window.setTimeout(() => {
      if (!deleting && len === role.length) setDeleting(true);
      else if (deleting && len === 0) {
        setDeleting(false);
        setIndex((i) => (i + 1) % roles.length);
      } else setLen((l) => l + (deleting ? -1 : 1));
    }, delay);
    return () => window.clearTimeout(t);
  }, [still, deleting, len, role, roles.length]);

  return (
    <div className="mt-4 flex min-h-9 items-center gap-3">
      {/* Full list for screen readers; the animated line is decorative. */}
      <p className="sr-only">{roles.join(" | ")}</p>
      <p aria-hidden="true" className="font-mono text-lg text-cyan sm:text-xl">
        <span className="text-muted-foreground">&gt; </span>
        {still ? role : role.slice(0, len)}
        <span className="animate-blink ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-cyan" />
      </p>
      {!reduced ? (
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play role animation" : "Pause role animation"}
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-foreground"
        >
          {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
        </button>
      ) : null}
    </div>
  );
}

// Where each floating chip sits around the portrait.
const chipSpots = [
  "left-[-4%] top-[10%]",
  "right-[-6%] top-[18%]",
  "left-[-10%] top-[52%]",
  "right-[-8%] top-[60%]",
  "left-[8%] bottom-[-2%]",
  "right-[10%] bottom-[-4%]",
];

export function Hero() {
  const socials = [
    { href: profile.linkedin, label: "LinkedIn", icon: <LinkedinIcon className="h-5 w-5" /> },
    { href: profile.github, label: "GitHub", icon: <GithubIcon className="h-5 w-5" /> },
    { href: `mailto:${profile.email}`, label: "Email", icon: <Mail className="h-5 w-5" aria-hidden="true" /> },
  ];

  return (
    <section id="home" className="relative overflow-hidden pt-28 sm:pt-32">
      <div aria-hidden="true" className="absolute inset-0">
        <div
          className="animate-aurora absolute -left-40 -top-40 h-[36rem] w-[36rem] rounded-full blur-3xl"
          style={{ background: "color-mix(in oklab, var(--primary) 22%, transparent)" }}
        />
        <div
          className="animate-aurora absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full blur-3xl"
          style={{ background: "color-mix(in oklab, var(--violet) 20%, transparent)", animationDelay: "-6s" }}
        />
        <NeuralBackground />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 pb-16 lg:grid-cols-[1.15fr_1fr] lg:pb-24">
        <div>
          <p className="font-mono text-sm tracking-[0.3em] text-cyan">HELLO WORLD, I'M</p>
          <h1 className="mt-4 text-5xl font-bold leading-[1.05] sm:text-7xl">
            <span className="text-gradient">{profile.name}.</span>
          </h1>
          <TypedRoles />
          <p className="mt-3 text-sm text-muted-foreground sm:text-base">{profile.subline}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/90">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#projects"
              className="bg-brand inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              Explore My Work
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={profile.resumeUrl}
              download
              className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-foreground transition-shadow hover:shadow-glow-cyan"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </a>
          </div>

          <ul className="mt-8 flex gap-3">
            {socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="glass inline-flex h-12 w-12 items-center justify-center rounded-full text-muted-foreground transition-all hover:-translate-y-0.5 hover:text-cyan hover:shadow-glow-cyan"
                >
                  {s.icon}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Neon-ringed portrait with drifting tech chips */}
        <div className="relative mx-auto aspect-square w-full max-w-[19rem] sm:max-w-sm lg:max-w-md">
          <div aria-hidden="true" className="ring-gradient animate-pulse-glow absolute -inset-6 rounded-full blur-3xl" />
          <div aria-hidden="true" className="ring-gradient animate-spin-slow absolute inset-0 rounded-full" />
          <div className="absolute inset-[6px] overflow-hidden rounded-full bg-background">
            <img
              src={portrait.url}
              alt="Portrait of Sneha Sharma"
              width={720}
              height={720}
              fetchPriority="high"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
          <ul aria-label="Technologies" className="contents">
            {profile.floatingTech.map((t, i) => (
              <li
                key={t}
                className={`glass animate-float absolute rounded-full px-3 py-1.5 font-mono text-xs text-foreground shadow-glow-cyan ${chipSpots[i % chipSpots.length] ?? ""}`}
                style={{ animationDelay: `${i * -1.1}s` }}
              >
                <span className="mr-1.5 inline-block h-1.5 w-1.5 rounded-full bg-cyan align-middle" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relative border-y border-border bg-card/40 py-4 backdrop-blur-sm">
        <p className="mx-auto max-w-7xl px-5 text-center font-display text-sm uppercase tracking-[0.2em] text-muted-foreground sm:text-base sm:tracking-[0.35em]">
          {profile.tagline}
        </p>
      </div>
    </section>
  );
}
