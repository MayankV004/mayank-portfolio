"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { ExternalLink, FileText, ArrowUpRight } from "lucide-react";
import { useParallax } from "@/hooks/useParallax";

interface Metric {
  value: string;
  label: string;
}

interface ProjectGroup {
  index: string;
  heading: string;
  subtitle?: string;
  link?: string;
  metrics?: Metric[];
  bullets: string[];
}

interface Experience {
  id: number;
  numeral: string;
  role: string;
  company: string;
  year: string;
  location: string;
  links: {
    label: string;
    url: string;
    icon: React.ComponentType<{ className?: string }>;
  }[];
  metrics?: Metric[];
  bullets?: string[];
  projects?: ProjectGroup[];
}

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    numeral: "I",
    role: "Software Engineer Intern",
    company: "OT Security Huddle",
    year: "Sep 2025 – Mar 2026",
    location: "Bangalore, India (Remote)",
    links: [
      {
        label: "Recommendation Letter",
        url: "https://drive.google.com/file/d/1zKXYjboOPt5DMQlCGOVIVVsN47JaY_5Q/view?usp=sharing",
        icon: FileText,
      },
      {
        label: "otsechuddle.com",
        url: "https://otsechuddle.com",
        icon: ExternalLink,
      },
      {
        label: "otsec.academy",
        url: "https://otsec.academy",
        icon: ExternalLink,
      },
    ],
    projects: [
      {
        index: "01",
        heading: "OT Career Compass",
        subtitle: "Gemini AI Roadmap Tool",
        metrics: [{ value: "320+", label: "Submissions" }],
        bullets: [
          "Built a tool that turns 10 answers about your background into an OT security career roadmap, using Gemini.",
          "It suggests a primary and an alternate role, with a weekly learning plan and certifications. 320+ submissions so far.",
        ],
      },
      {
        index: "02",
        heading: "OT Cyber Dome",
        subtitle: "Interactive 3D Security Quiz",
        bullets: [
          "Made a 3D quiz game in Three.js where you defend six IEC 62443 security layers.",
          "Added three difficulty levels, logins with Supabase and an admin dashboard.",
        ],
      },
      {
        index: "03",
        heading: "otsec.academy",
        subtitle: "Learning Management System",
        link: "https://otsec.academy",
        metrics: [
          { value: "500+", label: "Registered Users" },
          { value: "30+", label: "Enrollments" },
          { value: "4", label: "Live Courses" },
        ],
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
    numeral: "II",
    role: "Freelance Full-Stack Developer",
    company: "Eldroga Life Sciences",
    year: "May 2025 – Jun 2025",
    location: "Chennai, India (Remote)",
    links: [
      {
        label: "Recommendation Letter",
        url: "https://drive.google.com/file/d/1Bx_WPF_8aZhp3kGQ9o8EWIcQEB7za-SE/view?usp=sharing",
        icon: FileText,
      },
      {
        label: "View Project",
        url: "https://kidney-app.vercel.app",
        icon: ExternalLink,
      },
    ],
    metrics: [
      { value: "70%", label: "Less Manual Effort" },
      { value: "20+", label: "Patient Profiles" },
      { value: "5", label: "Disease Stages" },
    ],
    bullets: [
      "Worked in a team of two on a diet planner for chronic kidney disease (CKD). I built it with React, TypeScript, Node.js and Express.",
      "It generates and exports diet charts, cutting manual effort by 70%.",
      "We tested it on 20+ patient profiles across 5 disease stages and 3 age groups.",
    ],
  },
];

const revealVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  },
};

function MetricRow({ metrics }: { metrics: Metric[] }) {
  return (
    <div
      className={`grid gap-6 ${
        metrics.length === 1
          ? "grid-cols-1"
          : metrics.length === 2
          ? "grid-cols-2"
          : "grid-cols-2 sm:grid-cols-3"
      }`}
    >
      {metrics.map((metric) => (
        <div key={metric.label} className="flex flex-col">
          <span className="font-serif italic text-3xl md:text-4xl leading-none text-foreground">
            {metric.value}
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-1.5">
            {metric.label}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Experience() {
  const containerRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useParallax(
    headingRef as React.RefObject<HTMLElement>,
    { yPercent: -10, scrub: 1, start: "top bottom", end: "bottom top" },
    containerRef as React.RefObject<HTMLElement>
  );

  return (
    <section
      id="experience"
      ref={containerRef}
      className="py-24 md:py-32 bg-background relative overflow-x-clip"
    >
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
        {/* ── Section header ── */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-14 md:mb-20 gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80">
              {"// Experience"}
            </p>
            <h2
              ref={headingRef}
              className="font-syne text-4xl md:text-6xl font-bold tracking-tight uppercase text-foreground"
            >
              Experience
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Where I&apos;ve worked and what I&apos;ve shipped.
            </p>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground border border-border px-4 py-2 rounded-full hidden md:block">
            {String(EXPERIENCES.length).padStart(2, "0")} Positions
          </p>
        </div>

        {/* ── Editorial Sticky Ledger ── */}
        <div className="flex flex-col">
          {EXPERIENCES.map((exp) => (
            <article
              key={exp.id}
              className="border-t border-border py-14 md:py-20 first:pt-12 md:first:pt-16"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
                {/* ── Left: Sticky Role Anchor ── */}
                <div className="lg:col-span-4 lg:sticky lg:top-28 flex flex-col">
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span
                      aria-hidden="true"
                      className="font-serif italic text-5xl md:text-6xl leading-none text-primary/75 select-none"
                    >
                      {exp.numeral}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground border border-border bg-secondary/40 px-3 py-1.5 rounded-full whitespace-nowrap">
                      {exp.year}
                    </span>
                  </div>

                  <h3 className="font-sans text-3xl md:text-[2.2rem] font-bold tracking-tight leading-[1.12] text-foreground">
                    {exp.company}
                  </h3>
                  <p className="font-serif italic text-2xl md:text-[1.7rem] leading-snug text-primary mt-1.5">
                    {exp.role}
                  </p>
                  <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground mt-4">
                    {exp.location}
                  </p>

                  {exp.links.length > 0 && (
                    <div className="border-t border-border/70 mt-7 pt-5 flex flex-col gap-2.5">
                      {exp.links.map((link) => (
                        <a
                          key={link.label}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/link inline-flex items-center justify-between gap-2 py-1 font-mono text-xs text-muted-foreground hover:text-foreground transition-colors duration-200 border-b border-transparent hover:border-border"
                        >
                          <span className="inline-flex items-center gap-2">
                            <link.icon className="w-3.5 h-3.5 text-primary/80 shrink-0" />
                            {link.label}
                          </span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground/60 group-hover/link:text-primary group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-200 shrink-0" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>

                {/* ── Right: Folio of Shipped Work ── */}
                <div className="lg:col-span-8">
                  {exp.projects ? (
                    <div className="flex flex-col border-t border-border/70 lg:border-t-0">
                      {exp.projects.map((project, pIdx) => (
                        <motion.div
                          key={project.heading}
                          variants={revealVariants}
                          initial="hidden"
                          whileInView="show"
                          viewport={{ once: true, amount: "some" }}
                          className={`group/item relative py-8 md:py-10 ${
                            pIdx === 0
                              ? "lg:pt-0 border-b border-border/70"
                              : pIdx === exp.projects!.length - 1
                              ? "pb-2"
                              : "border-b border-border/70"
                          }`}
                        >
                          {/* Product heading row */}
                          <div className="flex flex-wrap items-baseline justify-between gap-4 mb-5">
                            <div className="flex items-baseline gap-4 min-w-0">
                              <span className="font-mono text-xs text-primary/80 shrink-0">
                                {project.index}
                              </span>
                              <div className="min-w-0">
                                <h4 className="font-sans text-xl md:text-2xl font-semibold tracking-tight text-foreground inline-flex items-center gap-2">
                                  {project.link ? (
                                    <a
                                      href={project.link}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="inline-flex items-center gap-1.5 hover:text-primary transition-colors"
                                    >
                                      {project.heading}
                                      <ArrowUpRight className="w-4 h-4 text-muted-foreground/70 group-hover/item:text-primary transition-colors" />
                                    </a>
                                  ) : (
                                    project.heading
                                  )}
                                </h4>
                                {project.subtitle && (
                                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground mt-1">
                                    {project.subtitle}
                                  </p>
                                )}
                              </div>
                            </div>

                            {/* Single compact metric sits flush-right */}
                            {project.metrics && project.metrics.length === 1 && (
                              <div className="text-left sm:text-right shrink-0">
                                <span className="font-serif italic text-3xl leading-none text-foreground">
                                  {project.metrics[0].value}
                                </span>
                                <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground mt-1">
                                  {project.metrics[0].label}
                                </span>
                              </div>
                            )}
                          </div>

                          {/* Multi-metric strip (featured products like otsec.academy) */}
                          {project.metrics && project.metrics.length > 1 && (
                            <div className="mb-6 py-5 px-5 md:px-6 rounded-xl bg-card border border-border/80">
                              <MetricRow metrics={project.metrics} />
                            </div>
                          )}

                          {/* Concise bullets */}
                          <ul className="space-y-3 pl-8 md:pl-9">
                            {project.bullets.map((bullet, bIdx) => (
                              <li
                                key={bIdx}
                                className="relative text-muted-foreground text-sm md:text-[15px] leading-relaxed group-hover/item:text-foreground/90 transition-colors duration-300"
                              >
                                <span
                                  aria-hidden="true"
                                  className="absolute -left-5 top-[0.65em] w-2 h-px bg-primary/60"
                                />
                                {bullet}
                              </li>
                            ))}
                          </ul>
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    <motion.div
                      variants={revealVariants}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: "some" }}
                      className="flex flex-col gap-8 border-t border-border/70 lg:border-t-0 pt-8 lg:pt-0"
                    >
                      {exp.metrics && exp.metrics.length > 0 && (
                        <div className="py-6 px-5 md:px-7 rounded-xl bg-card border border-border/80">
                          <MetricRow metrics={exp.metrics} />
                        </div>
                      )}

                      <ul className="space-y-4 pl-5">
                        {exp.bullets?.map((bullet, idx) => (
                          <li
                            key={idx}
                            className="relative text-muted-foreground text-base md:text-[17px] leading-relaxed"
                          >
                            <span
                              aria-hidden="true"
                              className="absolute -left-5 top-[0.72em] w-2 h-px bg-primary/70"
                            />
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
              </div>
            </article>
          ))}
          <div className="border-t border-border" />
        </div>
      </div>
    </section>
  );
}
