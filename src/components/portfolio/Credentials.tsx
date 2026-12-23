import { ArrowUpRight, Download, ExternalLink } from "lucide-react";

import { certifications, leadership, profile } from "@/data/portfolio";

import { Icon } from "./icons";
import { Reveal, SectionHeading } from "./motion";

export function Certifications() {
  return (
    <section id="certifications" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading title="Certifications & Achievements" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((c, i) => (
          <li key={c.title}>
            <Reveal delay={i * 60} className="glass hover-glow flex h-full flex-col p-6">
              <span className="bg-brand inline-flex h-12 w-12 items-center justify-center rounded-2xl text-primary-foreground shadow-glow">
                <Icon name={c.icon} className="h-6 w-6" />
              </span>
              <h3 className="mt-4 text-base font-semibold">{c.title}</h3>
              <p className="mt-1 font-mono text-xs text-cyan">
                {c.issuer}
                {c.date ? ` · ${c.date}` : ""}
              </p>
              {c.note ? <p className="mt-3 text-sm text-muted-foreground">{c.note}</p> : null}
              <div className="mt-auto flex flex-wrap gap-3 pt-5 text-sm">
                {c.certificateUrl ? (
                  <a
                    href={c.certificateUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-cyan hover:underline"
                  >
                    View Certificate <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                {c.relatedHref ? (
                  <a href={c.relatedHref} className="inline-flex items-center gap-1.5 text-cyan hover:underline">
                    {c.relatedLabel ?? "Learn more"} <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="mb-5 mt-14 text-2xl font-semibold">Leadership & Extracurricular Activities</h3>
      <ul className="grid gap-4 sm:grid-cols-2">
        {leadership.map((l, i) => (
          <li key={l.title + l.description}>
            <Reveal delay={i * 60} className="glass hover-glow flex h-full gap-4 p-5">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-cyan">
                <Icon name={l.icon} className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-xs text-cyan">
                  {l.tag} · {l.meta}
                </p>
                <h4 className="mt-1 font-semibold">{l.title}</h4>
                <p className="mt-2 text-sm text-muted-foreground">{l.description}</p>
                <ul className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                  {l.points.map((p) => (
                    <li key={p} className="flex gap-2.5">
                      <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-violet" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Resume() {
  return (
    <section id="resume" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading title="Resume" />
      <div className="grid gap-5 lg:grid-cols-2">
        <Reveal className="glass flex flex-col p-7">
          <h3 className="text-xl font-semibold">Professional summary</h3>
          <p className="mt-4 leading-relaxed text-muted-foreground">{profile.resumeSummary}</p>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <a
              href={profile.resumeUrl}
              download
              className="bg-brand inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume (PDF)
            </a>
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 font-semibold hover:border-cyan"
            >
              Open in new tab
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </Reveal>
        <Reveal delay={100} className="glass hidden overflow-hidden p-2 md:block">
          <iframe
            src={`${profile.resumeUrl}#toolbar=0&view=FitH`}
            title="Sneha Sharma resume preview"
            loading="lazy"
            className="h-[30rem] w-full rounded-xl bg-card"
          />
        </Reveal>
      </div>
    </section>
  );
}
