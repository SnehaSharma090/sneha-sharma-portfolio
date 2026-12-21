import portrait from "@/assets/sneha-sharma-portrait.webp.asset.json";
import { about, profile } from "@/data/portfolio";

import { Icon } from "./icons";
import { Counter, Reveal, SectionHeading } from "./motion";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading eyebrow="about me" title="About Me" description={profile.openTo} />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="glass hover-glow p-7 md:col-span-4 md:row-span-2">
          <h3 className="text-xl font-semibold">Who I am</h3>
          <div className="mt-4 space-y-4 leading-relaxed text-muted-foreground">
            {about.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>

        <Reveal delay={80} className="glass hover-glow flex items-center gap-5 p-6 md:col-span-2">
          <div className="relative h-24 w-24 shrink-0">
            <div aria-hidden="true" className="ring-gradient absolute inset-0 rounded-full" />
            <img
              src={portrait.url}
              alt="Sneha Sharma"
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              className="absolute inset-[3px] h-[calc(100%-6px)] w-[calc(100%-6px)] rounded-full object-cover"
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-lg font-semibold">{profile.name}</p>
            <p className="text-sm text-muted-foreground">{profile.title}</p>
            <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs text-cyan">
              <span className="h-2 w-2 rounded-full bg-cyan shadow-glow-cyan" />
              Available for opportunities
            </p>
          </div>
        </Reveal>

        <Reveal delay={140} className="glass hover-glow p-6 md:col-span-2">
          <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">Quick facts</h3>
          <dl className="mt-4 space-y-3 text-sm">
            {about.quickFacts.map((f) => (
              <div key={f.label}>
                <dt className="text-muted-foreground">{f.label}</dt>
                <dd className="font-medium text-foreground">{f.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>

      <dl className="mt-4 grid grid-cols-2 gap-4 md:grid-cols-5">
        {about.stats.map((s, i) => (
          <Reveal
            key={s.label}
            delay={i * 60}
            className={`glass hover-glow p-5 text-center ${i === about.stats.length - 1 ? "col-span-2 md:col-span-1" : ""}`}
          >
            <dd className="text-gradient font-display text-3xl font-bold sm:text-4xl">
              <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
            </dd>
            <dt className="mt-2 text-xs text-muted-foreground sm:text-sm">{s.label}</dt>
          </Reveal>
        ))}
      </dl>

      <h3 className="mb-5 mt-14 text-2xl font-semibold">What I Do</h3>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {about.services.map((s, i) => (
          <li key={s.title} className={i === 0 ? "sm:col-span-2 lg:col-span-2" : ""}>
            <Reveal delay={i * 50} className="glass hover-glow h-full p-6">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-cyan shadow-glow-cyan">
                <Icon name={s.icon} className="h-5 w-5" />
              </span>
              <h4 className="mt-4 text-base font-semibold">{s.title}</h4>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
