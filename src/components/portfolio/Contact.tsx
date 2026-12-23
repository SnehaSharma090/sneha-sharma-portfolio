import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowUp, CircleCheck, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { navSections, profile } from "@/data/portfolio";
import { submitContact } from "@/lib/contact.functions";
import { contactSchema, type ContactInput } from "@/lib/contact.schema";
import { sendContactEmail } from "@/lib/emailjs";

import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal, SectionHeading } from "./motion";

type Field = "name" | "email" | "subject" | "message";
const empty = { name: "", email: "", subject: "", message: "", website: "" };

function ContactForm() {
  const send = useServerFn(submitContact);
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const mutation = useMutation({
    // Each message is emailed to Sneha through EmailJS and also kept in the backend
    // as a backup; it counts as sent when at least one of the two worked.
    mutationFn: async (vars: { data: ContactInput }) => {
      // A filled honeypot means a bot: no email goes out.
      if (vars.data.website) return send(vars);
      const [saved, emailed] = await Promise.allSettled([send(vars), sendContactEmail(vars.data)]);
      const stored = saved.status === "fulfilled" && saved.value.ok;
      return { ok: stored || emailed.status === "fulfilled", emailed: emailed.status === "fulfilled" };
    },
    onSuccess: (res) => {
      if (res.ok) setValues(empty);
    },
  });
  const sent = mutation.data?.ok === true;
  const failed = mutation.isError || mutation.data?.ok === false;

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<Field, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if ((key === "name" || key === "email" || key === "subject" || key === "message") && !next[key]) {
          next[key] = issue.message;
        }
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate({ data: parsed.data });
  };

  if (sent) {
    return (
      <div role="status" className="flex h-full min-h-80 flex-col items-center justify-center text-center">
        <CircleCheck className="h-14 w-14 text-cyan" aria-hidden="true" />
        <h3 className="mt-4 text-2xl font-semibold">Message sent</h3>
        <p className="mt-2 max-w-sm text-muted-foreground">
          Thank you for reaching out. Your message has been received.
        </p>
        <button
          type="button"
          onClick={() => mutation.reset()}
          className="mt-6 rounded-full border border-border px-5 py-2 text-sm hover:border-cyan"
        >
          Send another message
        </button>
      </div>
    );
  }

  const field = (name: Field, label: string, control: (props: object) => ReactNode) => (
    <div>
      <Label htmlFor={`contact-${name}`}>{label}</Label>
      <div className="mt-2">
        {control({
          id: `contact-${name}`,
          name,
          value: values[name],
          "aria-invalid": errors[name] ? true : undefined,
          "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
          onChange: (e: { target: { value: string } }) => setValues((v) => ({ ...v, [name]: e.target.value })),
          className: "bg-background/60",
        })}
      </div>
      {errors[name] ? (
        <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-destructive">
          {errors[name]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", (p) => <Input {...p} autoComplete="name" maxLength={100} />)}
        {field("email", "Email", (p) => <Input {...p} type="email" autoComplete="email" maxLength={255} />)}
      </div>
      {field("subject", "Subject", (p) => <Input {...p} maxLength={150} />)}
      {field("message", "Message", (p) => <Textarea {...p} rows={6} maxLength={2000} />)}

      {/* Honeypot: hidden from people; bots that fill it are ignored. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => setValues((v) => ({ ...v, website: e.target.value }))}
          />
        </label>
      </div>

      {failed ? (
        <p role="alert" className="text-sm text-destructive">
          Your message could not be sent. Please try again, or email {profile.email} directly.
        </p>
      ) : null}

      <button
        type="submit"
        disabled={mutation.isPending}
        className="bg-brand inline-flex items-center gap-2 rounded-full px-6 py-3 font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5 disabled:opacity-60"
      >
        {mutation.isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Send className="h-4 w-4" aria-hidden="true" />
        )}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}

export function Contact() {
  const details = [
    { icon: <Mail className="h-5 w-5" aria-hidden="true" />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <LinkedinIcon className="h-5 w-5" />, label: "LinkedIn", value: profile.name, href: profile.linkedin },
    { icon: <GithubIcon className="h-5 w-5" />, label: "GitHub", value: profile.githubHandle, href: profile.github },
    { icon: <MapPin className="h-5 w-5" aria-hidden="true" />, label: "Location", value: profile.location },
    ...(profile.showPhone
      ? [
          {
            icon: <Phone className="h-5 w-5" aria-hidden="true" />,
            label: "Phone",
            value: profile.phone,
            href: `tel:${profile.phone.replace(/\s/g, "")}`,
          },
        ]
      : []),
  ];

  return (
    <section id="contact" className="mx-auto max-w-7xl px-5 py-20">
      <SectionHeading eyebrow="contact" title="Let's Build Something" description={profile.openTo} />
      <div className="grid gap-5 lg:grid-cols-[1fr_1.4fr]">
        <Reveal className="glass p-7">
          <h3 className="text-xl font-semibold">Contact details</h3>
          <ul className="mt-6 space-y-5">
            {details.map((d) => (
              <li key={d.label} className="flex items-center gap-4">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent text-cyan">
                  {d.icon}
                </span>
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{d.label}</p>
                  {"href" in d && d.href ? (
                    <a
                      href={d.href}
                      {...(d.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="block truncate font-medium hover:text-cyan"
                    >
                      {d.value}
                    </a>
                  ) : (
                    <p className="font-medium">{d.value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={100} className="glass relative p-7">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mt-10 border-t border-border">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
          <div>
            <p className="font-display text-xl font-bold">
              <span className="text-gradient">{profile.name}</span>
            </p>
            <p className="mt-1 text-sm text-muted-foreground">{profile.tagline}</p>
          </div>
          <nav aria-label="Quick links">
            <ul className="flex max-w-xl flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
              {navSections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} className="hover:text-foreground">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} {profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-cyan"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-cyan"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:text-cyan"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#home"
              className="ml-2 inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm hover:border-cyan"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
