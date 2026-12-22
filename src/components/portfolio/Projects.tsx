import { Eye } from "lucide-react";
import { useState } from "react";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { projectCategories, projects, type Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { GithubIcon, Icon } from "./icons";
import { Reveal, SectionHeading } from "./motion";

/** Preview area: the screenshot if one is set, otherwise a generated code-style tile. */
function Preview({ project }: { project: Project }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={`${project.title} screenshot`}
        loading="lazy"
        decoding="async"
        className="aspect-video w-full rounded-xl object-cover"
      />
    );
  }
  return (
    <div
      aria-hidden="true"
      className="relative flex aspect-video max-h-56 w-full flex-col justify-between overflow-hidden rounded-xl border border-border bg-background/70 p-4"
    >
      <div
        className="absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl"
        style={{ background: "color-mix(in oklab, var(--violet) 35%, transparent)" }}
      />
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-chart-4/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-cyan/70" />
      </div>
      <Icon name={project.icon} className="relative mx-auto h-12 w-12 text-cyan" />
      <p className="relative truncate font-mono text-xs text-muted-foreground">
        <span className="text-violet">$</span> {project.previewLabel}
      </p>
    </div>
  );
}

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="font-mono text-xs uppercase tracking-widest text-cyan">{title}</h4>
      <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
        {items.map((f) => (
          <li key={f} className="flex gap-2.5">
            <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
            <span>{f}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** `selected` is a project category, or undefined for "All". */
export function Projects({
  selected,
  onSelect,
}: {
  selected: string | undefined;
  onSelect: (category: string | undefined) => void;
}) {
  const [openId, setOpenId] = useState<string | null>(null);
  const current = projectCategories.find((c) => c === selected);
  const shown = current ? projects.filter((p) => p.categories.includes(current)) : projects;
  const open = projects.find((p) => p.id === openId);

  const tab = (value: string | undefined, label: string) => (
    <button
      key={label}
      type="button"
      aria-pressed={current === value}
      onClick={() => onSelect(value)}
      className={cn(
        "rounded-full border px-4 py-1.5 text-sm transition-all",
        current === value
          ? "bg-brand border-transparent font-semibold text-primary-foreground shadow-glow"
          : "border-border text-muted-foreground hover:border-cyan hover:text-foreground",
      )}
    >
      {label}
    </button>
  );

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading
        eyebrow="projects"
        title="Featured Projects"
        description="Applied AI, NLP, full-stack and CRM work — from research idea to working product."
      />
      <div role="group" aria-label="Filter projects by category" className="mb-8 flex flex-wrap gap-2">
        {tab(undefined, "All")}
        {projectCategories.map((c) => tab(c, c))}
      </div>

      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => (
          <li key={p.id} className={i === 0 && !current ? "md:col-span-2 lg:col-span-2" : ""}>
            <Reveal delay={(i % 3) * 70} className="glass hover-glow flex h-full flex-col p-5">
              <Preview project={p} />
              {p.badge ? (
                <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-cyan/50 px-3 py-1 font-mono text-[11px] text-cyan">
                  <span className="animate-pulse-glow h-1.5 w-1.5 rounded-full bg-cyan" />
                  {p.badge}
                </p>
              ) : null}
              <h3 className="mt-4 text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>

              {p.metrics ? (
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.metrics.map((m) => (
                    <li
                      key={m.label}
                      title={m.label}
                      className="rounded-lg bg-accent px-3 py-1.5 text-xs text-muted-foreground"
                    >
                      <span className="text-gradient mr-1.5 font-display text-base font-bold">{m.value}</span>
                      {m.label.split(" (")[0]}
                    </li>
                  ))}
                </ul>
              ) : null}

              <ul className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <li key={t} className="chip font-mono">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-6">
                <button
                  type="button"
                  onClick={() => setOpenId(p.id)}
                  aria-label={`View details: ${p.title}`}
                  className="bg-brand inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-glow"
                >
                  <Eye className="h-4 w-4" aria-hidden="true" />
                  View Details
                </button>
                <a
                  href={p.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`GitHub: ${p.title}`}
                  className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm text-foreground transition-colors hover:border-cyan"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <Dialog open={open !== undefined} onOpenChange={(o) => !o && setOpenId(null)}>
        {open ? (
          <DialogContent className="max-h-[88vh] overflow-y-auto border-border bg-card sm:max-w-2xl">
            <DialogHeader>
              {open.badge ? <p className="font-mono text-xs text-cyan">{open.badge}</p> : null}
              <DialogTitle className="font-display text-2xl">{open.title}</DialogTitle>
              <DialogDescription>{open.description}</DialogDescription>
            </DialogHeader>
            <div className="space-y-6">
              {open.metrics ? (
                <ul className="grid gap-3 sm:grid-cols-2">
                  {open.metrics.map((m) => (
                    <li key={m.label} className="rounded-xl bg-accent p-4">
                      <p className="text-gradient font-display text-3xl font-bold">{m.value}</p>
                      <p className="mt-1 text-xs text-muted-foreground">{m.label}</p>
                    </li>
                  ))}
                </ul>
              ) : null}
              <List title="Features" items={open.features} />
              {open.contribution ? <List title="My contribution" items={open.contribution} /> : null}
              {open.future ? <List title="Future development" items={open.future} /> : null}
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-cyan">Tech stack</h4>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {open.tech.map((t) => (
                    <li key={t} className="chip font-mono">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
              <a
                href={open.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-cyan"
              >
                <GithubIcon className="h-4 w-4" />
                View on GitHub
              </a>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}
