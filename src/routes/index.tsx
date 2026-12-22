import { createFileRoute } from "@tanstack/react-router";

import { About } from "@/components/portfolio/About";
import { GlowCursor } from "@/components/portfolio/Background";
import { Contact, Footer } from "@/components/portfolio/Contact";
import { Certifications, Resume } from "@/components/portfolio/Credentials";
import { Hero } from "@/components/portfolio/Hero";
import { Education, Experience } from "@/components/portfolio/Journey";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { profile } from "@/data/portfolio";

const title = "Sneha Sharma | AI/ML Engineer & Software Developer";
const description =
  "Portfolio of Sneha Sharma, AI & Machine Learning Engineer and M.Tech (Machine Intelligence) student at PES University, Bengaluru — Generative AI, RAG, NLP and full-stack projects.";

// Structured data that helps search engines understand who the site is about.
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.title,
  email: `mailto:${profile.email}`,
  address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "PES University" },
    { "@type": "CollegeOrUniversity", name: "ITM University" },
  ],
  knowsAbout: ["Machine Learning", "Generative AI", "Agentic AI", "RAG", "NLP", "Full-Stack Development"],
  sameAs: [profile.linkedin, profile.github],
};

export const Route = createFileRoute("/")({
  // The chosen skill and project filters live in the page address.
  validateSearch: (search: Record<string, unknown>): { skill?: string; category?: string } => {
    const skill = search["skill"];
    const category = search["category"];
    return {
      ...(typeof skill === "string" && skill ? { skill } : {}),
      ...(typeof category === "string" && category ? { category } : {}),
    };
  },
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Index,
});

function Index() {
  const { skill, category } = Route.useSearch();
  const navigate = Route.useNavigate();

  const setFilter = (key: "skill" | "category", value: string | undefined) => {
    void navigate({
      to: ".",
      search: (prev) => {
        const next = { ...prev };
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-card focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <GlowCursor />
      <Navbar />
      <main id="main" className="relative z-10">
        <Hero />
        <About />
        <Education />
        <Experience />
        <Skills selected={skill} onSelect={(v) => setFilter("skill", v)} />
        <Projects selected={category} onSelect={(v) => setFilter("category", v)} />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
