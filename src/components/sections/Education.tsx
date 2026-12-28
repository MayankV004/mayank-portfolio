"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { useParallax } from "@/hooks/useParallax";

export function Education() {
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
      id="education"
      className="py-24 md:py-32 bg-background relative overflow-x-clip"
    >
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div className="space-y-3 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-primary/80">
              {"// Education"}
            </p>
            <h2
              ref={headingRef}
              className="font-syne text-4xl md:text-6xl font-bold tracking-tight uppercase text-foreground"
            >
              Education
            </h2>
          </div>
          <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground hidden md:block">
            Class of 2027
          </p>
        </div>

        {/* Cardless Editorial Spread */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: "some" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="border-y border-border"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left: Institution & Degree */}
            <div className="lg:col-span-8 py-12 md:py-16 lg:pr-14 flex flex-col justify-between gap-10">
              <div className="space-y-4">
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                  Undergraduate Degree &middot; Final Year
                </p>
                <h3 className="font-sans text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.12] text-foreground">
                  Indian Institute of Information Technology, Kottayam
                </h3>
                <p className="font-serif italic text-2xl sm:text-3xl leading-snug text-primary pt-1">
                  B.Tech in Computer Science and Engineering
                </p>
              </div>

              <div className="space-y-5 pt-2">
                <p className="max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed">
                  Foundational studies focusing on Data Structures, Algorithms,
                  Software Engineering, and advanced AI methodologies. Actively
                  involved in the developer community and open-source
                  initiatives.
                </p>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground/80">
                  Data Structures &middot; Algorithms &middot; Software
                  Engineering &middot; Artificial Intelligence
                </p>
              </div>
            </div>

            {/* Right: Open Metadata Ledger */}
            <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-border py-10 md:py-12 lg:py-16 lg:pl-12 flex flex-col justify-between gap-10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground mb-3">
                  Cumulative GPA
                </p>
                <div className="flex items-baseline gap-2.5">
                  <span className="font-serif italic text-6xl sm:text-7xl leading-none text-foreground">
                    8.88
                  </span>
                  <span className="font-mono text-xs text-muted-foreground">
                    / 10.0
                  </span>
                </div>
              </div>

              <div className="border-t border-border/75 pt-6 space-y-6">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
                    Duration
                  </p>
                  <p className="font-sans text-lg font-medium text-foreground">
                    Aug 2023 – Apr 2027
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-1">
                    Location
                  </p>
                  <p className="font-sans text-lg font-medium text-foreground">
                    Kerala, India
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
