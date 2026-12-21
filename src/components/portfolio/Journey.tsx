import { Briefcase, GraduationCap } from "lucide-react";

import { coursework, education, experience } from "@/data/portfolio";

import { Reveal, SectionHeading } from "./motion";

export function Education() {
  return (
    <section id="education" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading eyebrow="education" title="Education" />
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <ol className="relative space-y-6 border-l border-border pl-8">
          {education.map((e, i) => (
            <li key={e.degree} className="relative">
              <span className="bg-brand absolute -left-[2.85rem] top-5 flex h-7 w-7 items-center justify-center rounded-full text-primary-foreground shadow-glow">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <Reveal delay={i * 100} className="glass hover-glow p-6">
                <p className="font-mono text-xs text-cyan">{e.period}</p>
                <h3 className="mt-2 text-lg font-semibold">{e.degree}</h3>
                <p className="mt-1 text-muted-foreground">
                  {e.school}, {e.place}
                </p>
                <p className="mt-3 inline-block rounded-full bg-accent px-3 py-1 font-mono text-xs text-foreground">
                  {e.grade}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal delay={120} className="glass h-fit p-6">
          <h3 className="font-mono text-xs uppercase tracking-widest text-cyan">Relevant coursework</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {coursework.map((c) => (
              <li key={c} className="chip chip-glow">
                {c}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading eyebrow="experience" title="Professional Journey" />
      <ol className="relative mx-auto max-w-4xl space-y-6 border-l border-border pl-8">
        {experience.map((e, i) => (
          <li key={e.id} id={e.id} className="relative scroll-mt-28">
            <span className="absolute -left-[2.85rem] top-5 flex h-7 w-7 items-center justify-center rounded-full border border-cyan bg-background text-cyan shadow-glow-cyan">
              <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <Reveal delay={i * 100} className="glass hover-glow p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">{e.role}</h3>
                <p className="font-mono text-xs text-cyan">{e.period}</p>
              </div>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{e.company}</p>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {e.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
