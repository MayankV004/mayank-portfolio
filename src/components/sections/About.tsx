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
                I&apos;m Mayank, a final-year Computer Science student at IIIT
                Kottayam (CGPA 8.88), based in Kota.
              </p>
              <p>
                At OT Security Huddle, I was the only developer on their web
                products. I moved the company site to Next.js and built a career
                roadmap tool, a 3D security quiz and the LMS behind
                otsec.academy. Real people signing up and paying taught me to
                care about the unglamorous parts, like access control and
                payment verification.
              </p>
              <p>
                Lately I&apos;ve been working on AI and backend projects: an
                on-call triage copilot, a distributed rate limiter and a
                clinical notes platform.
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
