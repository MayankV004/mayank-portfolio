"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { Award, Cloud, Terminal, ArrowUpRight } from "lucide-react";
import { useParallax } from "@/hooks/useParallax";

interface CertificationLink {
  label: string;
  url: string;
}

interface CertificationItem {
  index: string;
  title: string;
  organization: string;
  date: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  links?: CertificationLink[];
}

const CERTIFICATIONS: CertificationItem[] = [
  {
    index: "01",
    title: "Open Source Contributions",
    organization: "GirlScript & Social Summer of Code",
    date: "Jul – Nov 2025",
    category: "Open Source",
    icon: Award,
    description:
      "Merged 8 PRs across AI-integrated MERN applications contributing UI components and frontend improvements.",
    links: [
      {
        label: "GSSoC 2025 Certificate",
        url: "https://drive.google.com/file/d/1R3YgDWfW2NPeLKEoIoT53zYJoVc4VBz8/view",
      },
      {
        label: "SSoC 2025 Certificate",
        url: "https://drive.google.com/file/d/1YoAffUD58Sw1Wv1lk9ks3hZ_j7ZVk4jU/view",
      },
    ],
  },
  {
    index: "02",
    title: "Machine Learning Foundations",
    organization: "Amazon (AWS Educate)",
    date: "Jul 2025",
    category: "Certification",
    icon: Cloud,
    description:
      "Learned ML pipeline fundamentals and application to real-world business problems.",
    links: [
      {
        label: "View Badge",
        url: "https://www.credly.com/badges/4f3e969e-dc97-412f-8eca-87bf94877576/public_url",
      },
    ],
  },
  {
    index: "03",
    title: "LeetCode & Competitive Programming",
    organization: "LeetCode",
    date: "2024 – Present",
    category: "Milestone",
    icon: Terminal,
    description:
      "Actively solving algorithmic problems on LeetCode in Java and Python; earned the 100 Days Badge 2024 for sustained consistency. See live stats in Coding Profiles above.",
  },
];

export function Certifications() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useParallax(
    headingRef as React.RefObject<HTMLElement>,
    { yPercent: -10, scrub: 1, start: "top bottom", end: "bottom top" },
    sectionRef as React.RefObject<HTMLElement>
  );

  return (
    <section
      ref={sectionRef}
      id="certifications"
      className="py-24 md:py-32 bg-secondary/15 relative overflow-x-clip"
    >
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80">
              {"// Milestones"}
            </p>
            <h2
              ref={headingRef}
              className="font-syne text-4xl md:text-6xl font-bold tracking-tight uppercase text-foreground"
            >
              Achievements &amp; Certifications
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Recognition, credentials, and consistency outside class and work.
            </p>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground border border-border px-4 py-2 rounded-full hidden md:block">
            {String(CERTIFICATIONS.length).padStart(2, "0")} Entries
          </p>
        </div>

        {/* Hairline Editorial Ledger */}
        <div className="border-t border-border">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.article
              key={cert.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group border-b border-border py-8 md:py-10 px-2 md:px-4 transition-colors duration-300 hover:bg-card/60"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                {/* Left: Index + Icon + Date */}
                <div className="lg:col-span-3 flex items-center lg:flex-col lg:items-start gap-4">
                  <div className="flex items-center gap-3.5">
                    <span className="font-mono text-xs text-primary/80 tabular-nums">
                      {cert.index}
                    </span>
                    <div className="h-10 w-10 rounded-xl bg-secondary/70 border border-border/80 flex items-center justify-center text-muted-foreground group-hover:text-primary group-hover:border-primary/40 transition-colors duration-200">
                      <cert.icon className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="lg:pl-7">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                      {cert.date}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground/70 mt-1">
                      {cert.category}
                    </p>
                  </div>
                </div>

                {/* Middle: Title, Org, Description */}
                <div className="lg:col-span-6 space-y-2">
                  <h3 className="font-sans text-xl md:text-2xl font-semibold tracking-tight text-foreground">
                    {cert.title}
                  </h3>
                  <p className="font-serif italic text-xl text-primary leading-snug">
                    {cert.organization}
                  </p>
                  <p className="text-sm md:text-[15px] leading-relaxed text-muted-foreground pt-1 max-w-2xl">
                    {cert.description}
                  </p>
                </div>

                {/* Right: Credential Links */}
                <div className="lg:col-span-3 flex flex-col items-start lg:items-end justify-start gap-2.5 lg:pt-1">
                  {cert.links && cert.links.length > 0 ? (
                    cert.links.map((link) => (
                      <a
                        key={link.label}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/link inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground hover:text-primary border-b border-border hover:border-primary/60 pb-1 transition-colors duration-200"
                      >
                        {link.label}
                        <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                      </a>
                    ))
                  ) : (
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
                      100 Days Badge &middot; 2024
                    </span>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
