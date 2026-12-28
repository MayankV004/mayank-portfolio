"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { ArrowRight } from "lucide-react";
import ShimmerText from "@/components/kokonutui/shimmer-text";
import Link from "next/link";
import { useMultiParallax } from "@/hooks/useParallax";
import { HangingIdCard } from "@/components/ui/HangingIdCard";

const NAME_CHARS = "Hi, I'm Mayank Verma.".split("");

const letterContainerVariants = {
  hidden: {},
  show: {
    transition: {
      delayChildren: 0.3,
      staggerChildren: 0.035,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring" as const,
      stiffness: 220,
      damping: 18,
    },
  },
};

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  // Parallax depth
  useMultiParallax(
    [
      { ref: portraitRef, yPercent: 8 },
      { ref: textRef, yPercent: -6 },
    ],
    sectionRef as React.RefObject<HTMLElement>,
    { start: "top top", end: "bottom top", scrub: 1 }
  );

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-background pt-20"
    >
      {/* SVG Noise Texture Overlay */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.02] mix-blend-overlay"
        style={{
          backgroundImage:
            "url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E')",
        }}
      />

      <div className="w-full max-w-8xl mx-auto relative z-10 px-4 md:px-10 flex flex-col lg:flex-row justify-between items-center h-full gap-12 lg:gap-8 py-10 lg:py-0">
        {/* left: Hanging Animated ID Card */}
        <div
          ref={portraitRef}
          className="relative w-full lg:w-[45%] flex items-center justify-center shrink-0"
        >
          <HangingIdCard />
        </div>

        {/* right: Typography & CTAs */}
        <div
          ref={textRef}
          className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 w-full lg:w-[50%] shrink-0"
        >
          <div className="space-y-2 flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.p
              variants={letterContainerVariants}
              initial="hidden"
              animate="show"
              aria-label="Hi, I'm Mayank Verma."
              className="font-sans text-2xl sm:text-3xl lg:text-[2rem] font-semibold text-muted-foreground tracking-tight flex flex-wrap justify-center lg:justify-start"
            >
              {NAME_CHARS.map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  aria-hidden="true"
                  className={char === " " ? "inline w-[0.3em]" : "inline-block"}
                >
                  {char}
                </motion.span>
              ))}
            </motion.p>
            <ShimmerText className="font-syne py-1 text-5xl sm:text-6xl lg:text-[4.6rem] xl:text-[5.25rem] font-bold tracking-tight leading-[1.08]">
              Full Stack{" "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#059669] to-[#10b981] dark:from-[#00FF87] dark:to-[#10F981]">
                &amp;
              </span>{" "}
              <br className="hidden sm:block" />
              Gen AI{" "}
              <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#059669] to-[#10b981] dark:from-[#00FF87] dark:to-[#10F981]">
                Engineer
              </span>
              .
            </ShimmerText>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease: "easeOut" }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-2 pt-1 font-mono text-xs"
          >
            <span className="px-3 py-1 bg-secondary text-foreground border border-border">
              Full Stack
            </span>
            <span className="text-muted-foreground/40">/</span>
            <span className="px-3 py-1 bg-secondary text-foreground border border-border">
              Gen AI &amp; RAG
            </span>
            <span className="text-muted-foreground/40">/</span>
            <span className="px-3 py-1 bg-secondary text-foreground border border-border">
              DevOps &amp; Infrastructure
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease: "easeOut" }}
            className="max-w-[540px] text-muted-foreground text-lg md:text-xl/relaxed"
          >
            I&apos;m a CS student at IIIT Kottayam. I build web apps and
            LLM-based tools, and I like getting them past the demo stage, with
            tests, monitoring and real users.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5, ease: "easeOut" }}
            className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto"
          >
            <MagneticButton>
              <Link
                href="#work"
                className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-sm bg-primary px-8 text-base font-sans font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-[0_0_25px_rgba(0,255,135,0.4)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring gap-2 group"
              >
                View Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </MagneticButton>
            <MagneticButton>
              <Link
                href="#contact"
                className="inline-flex h-14 w-full sm:w-auto items-center justify-center rounded-sm border border-border bg-transparent px-8 text-base font-sans font-semibold transition-all hover:bg-secondary hover:text-secondary-foreground hover:border-primary/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Contact Me
              </Link>
            </MagneticButton>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
