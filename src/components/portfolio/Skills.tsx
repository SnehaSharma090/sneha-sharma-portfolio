import { skills } from "@/data/portfolio";
import { cn } from "@/lib/utils";

import { Icon } from "./icons";
import { Reveal, SectionHeading } from "./motion";

/** `selected` is a skill category id, or undefined for "All". */
export function Skills({
  selected,
  onSelect,
}: {
  selected: string | undefined;
  onSelect: (id: string | undefined) => void;
}) {
  const current = skills.some((s) => s.id === selected) ? selected : undefined;
  const shown = current ? skills.filter((s) => s.id === current) : skills;

  const tab = (id: string | undefined, label: string) => (
    <button
      key={label}
      type="button"
      aria-pressed={current === id}
      onClick={() => onSelect(id)}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-sm transition-all",
        current === id
          ? "bg-brand border-transparent font-semibold text-primary-foreground shadow-glow"
          : "border-border text-muted-foreground hover:border-cyan hover:text-foreground",
      )}
    >
      {label}
    </button>
  );

  return (
    <section id="skills" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading
        eyebrow="skills"
        title="Skills & Tech Stack"
        description="Pick a category to focus, or browse everything."
      />
      <div role="group" aria-label="Filter skills by category" className="mb-8 flex flex-wrap gap-2">
        {tab(undefined, "All")}
        {skills.map((s) => tab(s.id, s.title))}
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((s, i) => (
          <li key={s.id} className={current ? "sm:col-span-2 lg:col-span-3" : ""}>
            <Reveal delay={(i % 3) * 60} className="glass hover-glow h-full p-6">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-cyan">
                  <Icon name={s.icon} className="h-5 w-5" />
                </span>
                <h3 className="text-base font-semibold">{s.title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <li key={item} className="chip chip-glow font-mono">
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
