"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { RotateCw, Mail, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import GlareHover from "@/components/GlareHover";

const BARCODE_BARS = [
  2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 1, 2, 2, 1, 3, 1, 2,
];

const REST_STRAP_LENGTH = 72;

const BACK_DETAILS = [
  { label: "Focus", value: "Full Stack · Gen AI · DevOps" },
  { label: "Education", value: "IIIT Kottayam · CGPA 8.88" },
  { label: "Location", value: "Kerala, India" },
  { label: "Core Stack", value: "Next.js, TS, FastAPI, Docker, Go" },
  { label: "Problem Solving", value: "500+ DSA · LC / CF / GFG" },
  { label: "Email", value: "mayank.msverma@gmail.com" },
  { label: "Web", value: "www.mayankv.me" },
];

export function HangingIdCard() {
  const shouldReduceMotion = useReducedMotion();
  const cardBoundsRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const [flipped, setFlipped] = useState(false);

  // Drag offset of the clasp + card assembly relative to its rest position
  const rawDragX = useMotionValue(0);
  const rawDragY = useMotionValue(0);

  // Dynamic lanyard geometry locked strictly from top anchor (0, 0) to clasp top (dx, REST_STRAP_LENGTH + dy)
  const strapHeight = useTransform([rawDragX, rawDragY], (values: number[]) => {
    const dx = values[0] ?? 0;
    const dy = values[1] ?? 0;
    const y = Math.max(24, REST_STRAP_LENGTH + dy);
    return Math.hypot(dx, y);
  });

  const strapRotate = useTransform([rawDragX, rawDragY], (values: number[]) => {
    const dx = values[0] ?? 0;
    const dy = values[1] ?? 0;
    const y = Math.max(24, REST_STRAP_LENGTH + dy);
    return (Math.atan2(-dx, y) * 180) / Math.PI;
  });

  // Slight elastic thinning as the lanyard stretches longer
  const strapScaleX = useTransform(strapHeight, (h) => {
    const stretch = h - REST_STRAP_LENGTH;
    return Math.max(0.7, Math.min(1.12, 1 - stretch / 520));
  });

  // Card trails naturally along the lanyard angle while swinging
  const cardSwingRotate = useTransform(strapRotate, (deg) => deg * 0.7);

  // Subtle 3D tilt on pointer hover
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 220, damping: 20 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 220, damping: 20 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardBoundsRef.current) return;
    const rect = cardBoundsRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    tiltYRaw.set(relX * 14);
    tiltXRaw.set(-relY * 10);
  };

  const handlePointerLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
  };

  const handleCardClick = () => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    setFlipped((prev) => !prev);
  };

  return (
    <div
      className="relative flex flex-col items-center select-none w-full max-w-[360px] sm:max-w-[390px] mx-auto"
      style={{ perspective: 1400 }}
    >
      {/* Fixed top anchor bracket */}
      <div
        aria-hidden="true"
        className="w-20 h-2.5 rounded-full bg-border shadow-inner z-30 border border-foreground/10"
      />

      {/* Idle pendulum wrapper pivoted at anchor */}
      <motion.div
        style={{ transformOrigin: "50% 0%" }}
        initial={shouldReduceMotion ? false : { rotate: -7, opacity: 0, y: -18 }}
        animate={
          shouldReduceMotion
            ? { rotate: 0, opacity: 1, y: 0 }
            : {
                rotate: [-1.5, 1.5, -1.5],
                opacity: 1,
                y: 0,
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.55, ease: "easeOut" },
                y: { type: "spring", stiffness: 120, damping: 14 },
                rotate: {
                  duration: 6,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.5,
                },
              }
        }
        className="relative flex flex-col items-center w-full"
      >
        {/* Dynamic stretching lanyard anchored strictly at (50%, 0) */}
        <motion.div
          aria-hidden="true"
          style={{
            height: shouldReduceMotion ? REST_STRAP_LENGTH : strapHeight,
            rotate: shouldReduceMotion ? 0 : strapRotate,
            scaleX: shouldReduceMotion ? 1 : strapScaleX,
            transformOrigin: "50% 0%",
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.06) 4px, rgba(255,255,255,0.06) 6px)",
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-7 z-10 flex items-center justify-center overflow-hidden shadow-md bg-zinc-900 dark:bg-zinc-950 border-x border-primary/45 -mt-0.5 rounded-b-sm"
        >
          <span className="text-[7px] font-mono font-bold tracking-[0.25em] uppercase text-primary/90 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap">
            MAYANKV
          </span>
        </motion.div>

        {/* Draggable clasp + card assembly positioned right at the end of the strap */}
        <motion.div
          ref={cardBoundsRef}
          drag={!shouldReduceMotion}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.5}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 185, bounceDamping: 13 }}
          onDragStart={() => {
            didDragRef.current = true;
          }}
          onDragEnd={() => {
            setTimeout(() => {
              didDragRef.current = false;
            }, 60);
          }}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleCardClick}
          style={{
            marginTop: REST_STRAP_LENGTH - 4,
            x: rawDragX,
            y: rawDragY,
            rotate: shouldReduceMotion ? 0 : cardSwingRotate,
            transformOrigin: "50% 0%",
          }}
          whileTap={
            shouldReduceMotion ? undefined : { cursor: "grabbing", scale: 1.015 }
          }
          className="relative z-20 flex flex-col items-center w-full cursor-grab"
        >
          {/* Metallic swivel ring + clip attached firmly to the card */}
          <div aria-hidden="true" className="flex flex-col items-center z-30">
            <div className="w-8 h-3.5 rounded-sm bg-gradient-to-b from-zinc-300 via-zinc-500 to-zinc-700 border border-zinc-400/60 shadow-md" />
            <div className="w-2.5 h-3 rounded-b-sm bg-gradient-to-r from-zinc-400 via-zinc-200 to-zinc-500 -mt-0.5 shadow" />
            <div className="w-5 h-5 rounded-full border-[2.5px] border-zinc-400 dark:border-zinc-500 -mt-1.5 shadow-sm" />
            <div className="w-3.5 h-4 rounded-sm bg-gradient-to-b from-zinc-300 to-zinc-600 -mt-2 border border-zinc-400/50 shadow" />
          </div>

          {/* 3D tilt + flip wrapper */}
          <motion.div
            style={{
              rotateX: shouldReduceMotion ? 0 : tiltX,
              rotateY: shouldReduceMotion ? 0 : tiltY,
              transformStyle: "preserve-3d",
            }}
            className="relative -mt-2.5 w-full"
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 170, damping: 20 }
              }
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full"
            >
              {/* ════════════ FRONT FACE ════════════ */}
              <div
                style={{ backfaceVisibility: "hidden" }}
                className={`relative w-full rounded-2xl bg-card text-card-foreground border border-border shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] overflow-hidden ${
                  flipped ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                {/* Top accent bar */}
                <div className="h-1.5 w-full bg-gradient-to-r from-primary/70 via-primary to-primary/70" />

                {/* Punch slot cutout */}
                <div className="flex justify-center pt-3 pb-2">
                  <div className="w-14 h-3 rounded-full bg-background border border-border shadow-inner" />
                </div>

                {/* Card header */}
                <div className="px-5 pb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
                    </span>
                    Dev Pass // 2027
                  </span>
                  <span className="text-foreground/70 font-semibold">MV-004</span>
                </div>

                {/* Portrait frame with glare hover */}
                <div className="px-4">
                  <div className="relative w-full aspect-[4/4.6] rounded-xl overflow-hidden bg-secondary border border-border">
                    <GlareHover
                      width="100%"
                      height="100%"
                      borderRadius="0px"
                      borderColor="transparent"
                      background="transparent"
                      glareColor="#00FF87"
                      glareOpacity={0.2}
                      className="w-full h-full"
                    >
                      <Image
                        src="/assets/image.jpeg"
                        alt="Mayank Verma"
                        fill
                        sizes="(max-width: 640px) 90vw, 390px"
                        className="object-cover object-top pointer-events-none"
                        draggable={false}
                        priority
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />
                      <div className="absolute top-3 left-3 w-3.5 h-3.5 border-t-2 border-l-2 border-primary pointer-events-none" />
                      <div className="absolute bottom-3 right-3 w-3.5 h-3.5 border-b-2 border-r-2 border-primary pointer-events-none" />
                    </GlareHover>
                  </div>
                </div>

                {/* Card identity footer */}
                <div className="p-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-syne text-xl font-bold tracking-tight text-foreground leading-tight truncate">
                      Mayank Verma
                    </p>
                    <p className="font-mono text-[10px] uppercase tracking-widest text-primary mt-1">
                      Full Stack · Gen AI · DevOps
                    </p>
                    <p className="font-mono text-[10px] text-muted-foreground mt-0.5">
                      IIIT Kottayam · Kerala, IN
                    </p>
                  </div>

                  {/* Minimal barcode */}
                  <div
                    aria-hidden="true"
                    className="flex items-end gap-[1.5px] h-9 shrink-0 opacity-70"
                  >
                    {BARCODE_BARS.map((w, i) => (
                      <span
                        key={i}
                        className="bg-foreground rounded-[0.5px]"
                        style={{
                          width: `${w}px`,
                          height: i % 5 === 0 ? "100%" : "82%",
                        }}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* ════════════ BACK FACE ════════════ */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                }}
                className={`absolute inset-0 w-full h-full rounded-2xl bg-card text-card-foreground border border-border shadow-[0_24px_60px_-15px_rgba(0,0,0,0.45)] dark:shadow-[0_24px_70px_-15px_rgba(0,0,0,0.85)] overflow-hidden flex flex-col justify-between ${
                  flipped ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                <div>
                  {/* Top accent bar */}
                  <div className="h-1.5 w-full bg-gradient-to-r from-primary/70 via-primary to-primary/70" />

                  {/* Punch slot cutout */}
                  <div className="flex justify-center pt-3 pb-2">
                    <div className="w-14 h-3 rounded-full bg-background border border-border shadow-inner" />
                  </div>

                  {/* Back header */}
                  <div className="px-5 pb-3 flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.18em] text-muted-foreground border-b border-border/70">
                    <span className="text-primary font-semibold">
                      Spec Sheet // Back
                    </span>
                    <span>B.Tech CSE &apos;27</span>
                  </div>

                  {/* Magnetic stripe */}
                  <div
                    aria-hidden="true"
                    className="w-full h-8 bg-zinc-900 dark:bg-zinc-950 my-3 flex items-center px-5"
                  >
                    <span className="font-mono text-[8px] tracking-[0.3em] uppercase text-zinc-400">
                      AUTHORIZED · BUILDER · MV-004
                    </span>
                  </div>

                  {/* Identity & details list */}
                  <dl className="px-5 space-y-2.5 text-xs">
                    {BACK_DETAILS.map((item) => (
                      <div
                        key={item.label}
                        className="flex flex-col border-b border-border/50 pb-2 last:border-b-0"
                      >
                        <dt className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                          {item.label}
                        </dt>
                        <dd className="font-mono text-[11px] sm:text-xs font-medium text-foreground mt-0.5 truncate">
                          {item.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Back footer links */}
                <div className="px-5 py-4 border-t border-border bg-secondary/35 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <a
                      href="https://github.com/MayankV004"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="GitHub profile"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <FaGithub className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="https://www.linkedin.com/in/mayankverma2027"
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="LinkedIn profile"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <FaLinkedin className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href="mailto:mayank.msverma@gmail.com"
                      onClick={(e) => e.stopPropagation()}
                      aria-label="Send email"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-card text-foreground hover:border-primary/50 hover:text-primary transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <a
                    href="#contact"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-widest text-primary hover:underline"
                  >
                    Connect
                    <ArrowUpRight className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Subtle interaction hint + accessible flip control */}
      <div className="mt-4 flex items-center gap-3">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/70">
          {shouldReduceMotion ? "Click card to flip" : "Drag to stretch · Click to flip"}
        </span>
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-label={flipped ? "Show front of ID card" : "Flip ID card to view details"}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-border bg-card/80 text-[10px] font-mono uppercase tracking-wider text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCw
            className={`w-3 h-3 transition-transform duration-300 ${
              flipped ? "rotate-180" : "rotate-0"
            }`}
          />
          Flip
        </button>
      </div>
    </div>
  );
}
