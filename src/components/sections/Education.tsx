"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { useMultiParallax } from "@/hooks/useParallax";

export function Education() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useMultiParallax(
    [
      { ref: headingRef as React.RefObject<HTMLElement>, yPercent: -15 },
      { ref: contentRef as React.RefObject<HTMLElement>, yPercent: -6 },
    ],
    sectionRef as React.RefObject<HTMLElement>,
    { start: "top bottom", end: "bottom top", scrub: 1 }
  );

  return (
    <section ref={sectionRef} id="education" className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="w-full max-w-8xl mx-auto px-4 md:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center gap-4 mb-20 text-muted-foreground/50">
          <GraduationCap className="w-8 h-8" />
          <h2 ref={headingRef} className="font-mono text-sm uppercase tracking-[0.3em]">Education</h2>
          <div className="h-[1px] flex-1 bg-border/40"></div>
        </div>

        <motion.div
          ref={contentRef}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col lg:flex-row gap-12 lg:gap-24 items-start"
        >
          {/* Main Typography Area */}
          <div className="flex-1 space-y-8">
            <h3 className="font-syne text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.05] tracking-tight">
              Indian Institute of Information Technology, Kottayam
            </h3>
            
            <div className="h-[1px] w-full max-w-sm bg-primary/40 shadow-[0_0_8px_rgba(0,255,135,0.3)]"></div>

            <div className="space-y-6">
              <h4 className="font-serif italic text-3xl md:text-4xl text-primary">
                B.Tech in Computer Science and Engineering
              </h4>
              <p className="max-w-2xl text-muted-foreground text-lg md:text-xl leading-relaxed">
                Foundational studies focusing on Data Structures, Algorithms, Software Engineering, and advanced AI methodologies. Actively involved in the developer community and open-source initiatives.
              </p>
            </div>
          </div>

          {/* Metadata Sidebar */}
          <div className="lg:w-[300px] flex-shrink-0 flex flex-col gap-8 pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-border/40 lg:pl-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Duration</p>
              <p className="font-syne font-medium text-xl text-foreground">Aug 2023 – Apr 2027</p>
            </div>
            
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Location</p>
              <p className="font-syne font-medium text-xl text-foreground">Kerala, India</p>
            </div>
            
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground mb-2">Academic Performance</p>
              <div className="inline-flex items-center gap-3 px-4 py-3 bg-primary/10 border border-primary/20 rounded-sm shadow-[0_0_15px_rgba(0,255,135,0.15)]">
                <span className="font-syne font-bold text-3xl text-primary leading-none">8.88</span>
                <span className="font-mono text-sm text-primary/80">/10.0 CGPA</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
