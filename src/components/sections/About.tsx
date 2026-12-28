"use client";

import { useRef } from "react";
import { NumberCounter } from "@/components/ui/NumberCounter";
import { useMultiParallax } from "@/hooks/useParallax";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useMultiParallax(
    [
      { ref: headlineRef as React.RefObject<HTMLElement>, yPercent: -18 },
      { ref: statsRef as React.RefObject<HTMLElement>, yPercent: -8 },
    ],
    sectionRef as React.RefObject<HTMLElement>,
    { start: "top bottom", end: "bottom top", scrub: 1 }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 bg-secondary/15 text-foreground overflow-hidden relative"
    >
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
        {/* ── Full-width headline ── */}
        <div className="border-b border-border pb-10 mb-12">
          <p className="text-xs font-mono uppercase tracking-widest text-primary/80 mb-4">
            {"// About me"}
          </p>
          <h2
            ref={headlineRef}
            className="font-syne text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter uppercase leading-none"
          >
            Built to Ship.
          </h2>
        </div>

        {/* ── Two-column: bio left | stats right ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-8">
          {/* Bio */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6 text-lg md:text-xl leading-relaxed text-muted-foreground">
              <p className="font-medium text-foreground">
                I&apos;m Mayank Verma — a B.Tech Computer Science student at
                IIIT Kottayam (CGPA 8.88), and a full-stack engineer who builds
                products that are fast, purposeful, and production-ready.
              </p>
              <p>
                During my internship at OT Security Huddle, I shipped three
                production systems: OT Career Compass — a Gemini-powered role
                assessment tool with 320+ submissions at a 97.5% plan
                generation rate; OT Cyber Dome — a Three.js 3D security quiz
                with 79 attempts at a 92% pass rate; and otsec.academy — a
                full LMS with Razorpay payments, SHA-256 certificates, and 256
                live users across 29 enrollments.
              </p>
              <p>
                Beyond the internship, I&apos;ve built Origyn — a blockchain
                document verification platform with a 6-service Dockerized
                architecture — and Pluto, an AI frontend builder generating
                React components inside isolated E2B sandboxes, now serving
                50+ active users. My stack spans Next.js, TypeScript, Node.js,
                PostgreSQL, Docker, FastAPI, and beyond. Whether it&apos;s a
                polished UI, a resilient backend, or a CI/CD pipeline — I see
                it through from first commit to deployment.
              </p>
            </div>
          </div>

          {/* Stats */}
          <div
            ref={statsRef}
            className="lg:col-span-5 flex flex-col justify-center gap-8 lg:pl-12 lg:border-l border-border"
          >
            <div className="flex flex-col">
              <span className="text-6xl md:text-7xl font-syne font-bold text-foreground leading-none mb-1">
                <NumberCounter value={2} />
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-2">
                Internships
              </span>
            </div>
            <div className="flex flex-col border-t border-border pt-8">
              <span className="text-6xl md:text-7xl font-syne font-bold text-foreground leading-none mb-1">
                500+
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-muted-foreground mt-2">
                DSA Problems Solved
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
