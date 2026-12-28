"use client";

import { useRef } from "react";
import { ExternalLink, FileText, ArrowUpRight } from "lucide-react";
import { useParallax } from "@/hooks/useParallax";

interface ProjectGroup {
  heading: string;
  bullets: string[];
}

interface Experience {
  id: number;
  role: string;
  company: string;
  year: string;
  location: string;
  links: { label: string; url: string; icon: React.ComponentType<{ className?: string }> }[];
  /** Use either `bullets` (flat) or `projects` (grouped with headings) */
  bullets?: string[];
  projects?: ProjectGroup[];
}

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: "Software Engineer Intern",
    company: "OT Security Huddle",
    year: "Sep 2025 – Mar 2026",
    location: "Bangalore, India (Remote)",
    links: [
      { label: "Recommendation Letter", url: "https://drive.google.com/file/d/1zKXYjboOPt5DMQlCGOVIVVsN47JaY_5Q/view?usp=sharing", icon: FileText },
      { label: "otsechuddle.com", url: "https://otsechuddle.com", icon: ExternalLink },
      { label: "otsec.academy", url: "https://otsec.academy", icon: ExternalLink },
    ],
    projects: [
      {
        heading: "OT Career Compass",
        bullets: [
          "Built a tool that turns 10 answers about your background into an OT security career roadmap, using Gemini.",
          "It suggests a primary and an alternate role, with a weekly learning plan and certifications. 320+ submissions so far.",
        ],
      },
      {
        heading: "OT Cyber Dome",
        bullets: [
          "Made a 3D quiz game in Three.js where you defend six IEC 62443 security layers.",
          "Added three difficulty levels, logins with Supabase and an admin dashboard.",
        ],
      },
      {
        heading: "otsec.academy",
        bullets: [
          "Built the LMS from scratch: courses, lessons, quizzes, flashcards and progress tracking.",
          "Added Razorpay payments, role-based access and verifiable certificates.",
          "500+ registered users and 30+ enrollments across 4 courses.",
        ],
      },
    ],
  },
  {
    id: 2,
    role: "Freelance Full-Stack Developer",
    company: "Eldroga Life Sciences",
    year: "May 2025 – Jun 2025",
    location: "Chennai, India (Remote)",
    links: [
      { label: "Recommendation Letter", url: "https://drive.google.com/file/d/1Bx_WPF_8aZhp3kGQ9o8EWIcQEB7za-SE/view?usp=sharing", icon: FileText },
      { label: "View Project", url: "https://kidney-app.vercel.app", icon: ExternalLink },
    ],
    bullets: [
      "Worked in a team of two on a diet planner for chronic kidney disease (CKD). I built it with React, TypeScript, Node.js and Express.",
      "It generates and exports diet charts, cutting manual effort by 70%.",
      "We tested it on 20+ patient profiles across 5 disease stages and 3 age groups.",
    ],
  },
];

export function Experience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useParallax(
    headingRef as React.RefObject<HTMLElement>,
    { yPercent: -12, scrub: 1, start: "top bottom", end: "bottom top" },
    containerRef as React.RefObject<HTMLElement>,
  );

  return (
    <section id="experience" className="py-24 md:py-32 bg-background" ref={containerRef}>
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">

        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
          <div className="space-y-4 max-w-2xl">
            <h2
              ref={headingRef}
              className="font-syne text-4xl md:text-6xl font-bold tracking-tight uppercase"
            >
              Experience
            </h2>
            <p className="text-muted-foreground text-lg">
              Where I&apos;ve worked and what I&apos;ve shipped.
            </p>
          </div>
          <p className="text-sm font-mono text-muted-foreground border border-border px-4 py-2 rounded-full hidden md:block">
            {EXPERIENCES.length} POSITIONS
          </p>
        </div>

        {/* ── Experience rows ── */}
        <div className="flex flex-col border-t border-border">
          {EXPERIENCES.map((exp) => (
            <div
              key={exp.id}
              className="group border-b border-border py-10 md:py-14 relative overflow-hidden transition-colors duration-500 px-2 md:px-4"
            >
              {/* Hover background sweep */}
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-[1fr_auto] gap-8 md:gap-12 transition-transform duration-500 group-hover:translate-x-2">

                {/* ── Left: meta + content ── */}
                <div className="flex flex-col gap-6">

                  {/* Role + company + meta */}
                  <div className="flex flex-col gap-2">
                    <p className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-foreground font-bold mb-1">
                      {exp.location}
                    </p>
                    <h3 className="font-sans text-3xl md:text-5xl font-bold tracking-tight leading-none mb-1 text-foreground">
                      {exp.company}
                    </h3>
                    <p className="text-xl md:text-2xl font-serif italic text-primary">
                      {exp.role}
                    </p>
                  </div>

                  {/* ── Grouped projects with headings ── */}
                  {exp.projects ? (
                    <div className="flex flex-col gap-6">
                      {exp.projects.map((project, pIdx) => (
                        <div key={pIdx} className="flex flex-col gap-2">
                          {/* Project heading */}
                          <p className="text-base md:text-lg font-bold text-foreground flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary inline-block shadow-[0_0_6px_rgba(0,255,135,0.7)]" />
                            {project.heading}
                          </p>
                          {/* Project bullets */}
                          <ul className="flex flex-col gap-2">
                            {project.bullets.map((bullet, bIdx) => (
                              <li key={bIdx} className="flex gap-4 items-start group/bullet">
                                <span className="shrink-0 mt-[7px] w-1 h-1 rounded-full bg-muted-foreground/40 group-hover/bullet:bg-foreground transition-colors duration-300" />
                                <span className="text-muted-foreground text-sm md:text-base leading-relaxed group-hover/bullet:text-foreground transition-colors duration-300">
                                  {bullet}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  ) : (
                    /* ── Flat bullets (other experiences) ── */
                    <ul className="flex flex-col gap-3 md:gap-4">
                      {exp.bullets?.map((bullet, idx) => (
                        <li key={idx} className="flex gap-4 items-start group/bullet">
                          <span className="shrink-0 mt-[7px] w-1 h-1 rounded-full bg-muted-foreground/40 group-hover/bullet:bg-foreground transition-colors duration-300" />
                          <span className="text-muted-foreground text-sm md:text-base leading-relaxed group-hover/bullet:text-foreground/90 transition-colors duration-300">
                            {bullet}
                          </span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Links */}
                  {exp.links.length > 0 && (
                    <div className="flex flex-wrap gap-3 pt-1">
                      {exp.links.map((link, lIdx) => (
                        <a
                          key={lIdx}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                        >
                          <link.icon className="w-3.5 h-3.5" />
                          {link.label}
                          <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover/link:opacity-100 group-hover/link:translate-x-0 transition-all duration-200" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* ── Right: year badge ── */}
                <div className="flex md:flex-col md:items-end md:justify-start gap-4">
                  <span className="font-mono text-sm md:text-base tracking-widest uppercase text-foreground font-bold whitespace-nowrap bg-secondary/40 px-3 py-1.5 rounded-md border border-border/50 shadow-sm">
                    {exp.year}
                  </span>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
