"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { Calendar, ArrowUpRight, Copy, Check, AlertCircle } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MagneticButton } from "@/components/ui/MagneticButton";

const EMAIL = "mayank.msverma@gmail.com";

const CHANNELS = [
  {
    id: "github",
    label: "GitHub",
    handle: "@MayankV004",
    href: "https://github.com/MayankV004",
    Icon: FaGithub,
    description: "See my open-source work",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    handle: "mayank-verma",
    href: "https://www.linkedin.com/in/mayankverma2027",
    Icon: FaLinkedin,
    description: "Let's connect professionally",
  },
  {
    id: "calendly",
    label: "Calendly",
    handle: "Book a call",
    href: "https://calendly.com/mayank-msverma/30min",
    Icon: Calendar,
    description: "Schedule a 30-min chat",
  },
];

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const emailRef = useRef<HTMLDivElement>(null);
  const rowsRef = useRef<(HTMLAnchorElement | null)[]>([]);
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
    setTimeout(() => setCopyState("idle"), 2000);
  };

  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      const trigger = sectionRef.current;

      if (headingRef.current) {
        gsap.to(headingRef.current, {
          yPercent: -15,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
            invalidateOnRefresh: true,
          },
        });
      }

      if (emailRef.current) {
        gsap.fromTo(
          emailRef.current,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: emailRef.current,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }

      rowsRef.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            delay: i * 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: row,
              start: "top 90%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="py-24 md:py-32 bg-background relative overflow-hidden"
    >
      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 md:mb-24 gap-6">
          <div ref={headingRef} className="max-w-2xl">
            <p className="text-xs font-mono uppercase tracking-widest text-primary/80 mb-4">
              {"// Get in touch"}
            </p>
            <h2 className="font-syne text-6xl md:text-8xl lg:text-[9rem] font-bold tracking-tighter uppercase leading-none mb-6">
              Let&apos;s
              <br className="hidden md:block" /> Connect.
            </h2>
            <p className="text-muted-foreground text-lg md:text-xl">
              I&apos;m open to internships, freelance work, and interesting
              collaborations. Pick the channel that works best for you.
            </p>
          </div>

          <div className="hidden md:flex items-center gap-2.5 font-mono text-sm text-muted-foreground border border-border px-4 py-2 rounded-full shrink-0">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary shadow-[0_0_6px_rgba(0,255,135,0.8)]" />
            </span>
            Open to opportunities
          </div>
        </div>

        {/* Email centerpiece */}
        <div
          ref={emailRef}
          className="border-y border-border py-12 md:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6"
        >
          <MagneticButton className="group/email max-w-full min-w-0 justify-start">
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-3 md:gap-5 font-syne text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tighter text-foreground break-all sm:break-normal min-w-0"
            >
              <span className="relative min-w-0">
                {EMAIL}
                <span className="absolute left-0 -bottom-1 md:-bottom-2 h-0.5 md:h-0.75 w-full bg-primary scale-x-0 origin-left group-hover/email:scale-x-100 transition-transform duration-500 ease-out shadow-[0_0_8px_rgba(0,255,135,0.6)]" />
              </span>
              <ArrowUpRight className="w-7 h-7 md:w-10 md:h-10 shrink-0 transition-transform duration-300 group-hover/email:translate-x-1.5 group-hover/email:-translate-y-1.5" />
            </a>
          </MagneticButton>

          <button
            type="button"
            onClick={handleCopy}
            className="shrink-0 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground border border-border hover:border-foreground rounded-full px-4 py-2.5 transition-colors duration-300 w-fit"
          >
            {copyState === "copied" ? (
              <>
                <Check className="w-3.5 h-3.5 text-primary" /> Copied
              </>
            ) : copyState === "error" ? (
              <>
                <AlertCircle className="w-3.5 h-3.5 text-destructive" /> Copy failed
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" /> Copy email
              </>
            )}
          </button>
        </div>

        {/* Channel rows */}
        <div className="flex flex-col">
          {CHANNELS.map((channel, idx) => (
            <a
              key={channel.id}
              ref={(el) => {
                rowsRef.current[idx] = el;
              }}
              href={channel.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group/row relative flex items-center justify-between gap-6 py-6 md:py-8 border-b border-border overflow-hidden transition-colors duration-500 px-2 md:px-4"
            >
              {/* Hover sweep */}
              <div className="absolute inset-0 bg-primary/5 translate-y-full group-hover/row:translate-y-0 transition-transform duration-500 ease-out" />

              <div className="relative z-10 flex items-center gap-5 md:gap-8 transition-transform duration-500 group-hover/row:translate-x-2">
                <span className="hidden sm:inline font-mono text-xs text-muted-foreground w-6 shrink-0">
                  0{idx + 1}
                </span>
                <channel.Icon className="w-5 h-5 md:w-6 md:h-6 shrink-0" />
                <div className="flex flex-col">
                  <span className="font-syne text-lg md:text-2xl font-bold tracking-tight text-foreground">
                    {channel.label}
                  </span>
                  <span className="text-xs md:text-sm text-muted-foreground">
                    {channel.description}
                  </span>
                </div>
              </div>

              <div className="relative z-10 flex items-center gap-4 md:gap-6">
                <span className="hidden sm:inline font-mono text-xs md:text-sm text-muted-foreground group-hover/row:text-foreground transition-colors duration-300">
                  {channel.handle}
                </span>
                <ArrowUpRight className="w-5 h-5 md:w-6 md:h-6 text-muted-foreground/50 group-hover/row:text-primary group-hover/row:translate-x-1 group-hover/row:-translate-y-1 transition-all duration-300 shrink-0" />
              </div>
            </a>
          ))}
        </div>
      </div>

      {/* Footer */}
      <div className="mt-20 md:mt-28 text-center text-sm font-mono text-muted-foreground/50">
        &copy; {new Date().getFullYear()} Mayank Verma. Built with Next.js &amp;
        Tailwind.
      </div>
    </section>
  );
}
