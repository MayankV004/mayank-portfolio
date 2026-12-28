"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import Image from "next/image";
import { RotateCw } from "lucide-react";

const REST_STRAP_LENGTH = 84;

export function HangingIdCard() {
  const shouldReduceMotion = useReducedMotion();
  const cardBoundsRef = useRef<HTMLDivElement>(null);
  const didDragRef = useRef(false);
  const [flipped, setFlipped] = useState(false);

  // Drag offset of the clasp + card assembly relative to its rest position
  const rawDragX = useMotionValue(0);
  const rawDragY = useMotionValue(0);

  // Dynamic lanyard geometry locked strictly from top anchor (0, 0) to clasp top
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

  // Subtle elastic thinning as the lanyard stretches
  const strapScaleX = useTransform(strapHeight, (h) => {
    const stretch = h - REST_STRAP_LENGTH;
    return Math.max(0.72, Math.min(1.08, 1 - stretch / 540));
  });

  // Card trails naturally along the lanyard angle while swinging
  const cardSwingRotate = useTransform(strapRotate, (deg) => deg * 0.65);

  // Subtle 3D tilt + pointer-tracked specular sheen
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);
  const tiltX = useSpring(tiltXRaw, { stiffness: 200, damping: 22 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 200, damping: 22 });

  const sheenXRaw = useMotionValue(50);
  const sheenYRaw = useMotionValue(25);
  const sheenOpacityRaw = useMotionValue(0);
  const sheenX = useSpring(sheenXRaw, { stiffness: 220, damping: 26 });
  const sheenY = useSpring(sheenYRaw, { stiffness: 220, damping: 26 });
  const sheenOpacity = useSpring(sheenOpacityRaw, {
    stiffness: 180,
    damping: 26,
  });

  const sheenBackground = useMotionTemplate`radial-gradient(280px circle at ${sheenX}% ${sheenY}%, color-mix(in srgb, var(--primary) 14%, rgba(255,255,255,0.12)), transparent 68%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardBoundsRef.current) return;
    const rect = cardBoundsRef.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const relY = (e.clientY - rect.top) / rect.height;
    tiltYRaw.set((relX - 0.5) * 12);
    tiltXRaw.set(-(relY - 0.5) * 9);
    sheenXRaw.set(relX * 100);
    sheenYRaw.set(relY * 100);
    sheenOpacityRaw.set(1);
  };

  const handlePointerLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    sheenOpacityRaw.set(0);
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
      className="relative flex flex-col items-center select-none w-full max-w-[340px] sm:max-w-[372px] mx-auto"
      style={{ perspective: 1400 }}
    >
      {/* Minimal top anchor bar */}
      <div
        aria-hidden="true"
        className="w-16 h-2 rounded-full bg-zinc-300 dark:bg-zinc-800 border border-border shadow-inner z-30"
      />

      {/* Idle pendulum wrapper pivoted at anchor */}
      <motion.div
        style={{ transformOrigin: "50% 0%" }}
        initial={shouldReduceMotion ? false : { rotate: -5, opacity: 0, y: -14 }}
        animate={
          shouldReduceMotion
            ? { rotate: 0, opacity: 1, y: 0 }
            : {
                rotate: [-1.1, 1.1, -1.1],
                opacity: 1,
                y: 0,
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0.3 }
            : {
                opacity: { duration: 0.6, ease: "easeOut" },
                y: { type: "spring", stiffness: 110, damping: 16 },
                rotate: {
                  duration: 7,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                  delay: 0.5,
                },
              }
        }
        className="relative flex flex-col items-center w-full"
      >
        {/* Slim tonal woven lanyard strap anchored at (50%, 0) */}
        <motion.div
          aria-hidden="true"
          style={{
            height: shouldReduceMotion ? REST_STRAP_LENGTH : strapHeight,
            rotate: shouldReduceMotion ? 0 : strapRotate,
            scaleX: shouldReduceMotion ? 1 : strapScaleX,
            transformOrigin: "50% 0%",
            backgroundImage:
              "repeating-linear-gradient(45deg, transparent, transparent 3px, rgba(255,255,255,0.045) 3px, rgba(255,255,255,0.045) 5px)",
          }}
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[24px] z-10 flex items-center justify-center overflow-hidden bg-zinc-800 dark:bg-zinc-900 border-x border-primary/45 shadow-sm -mt-0.5"
        >
          <span className="text-[8px] font-mono font-semibold tracking-[0.22em] uppercase text-primary/90 [writing-mode:vertical-rl] rotate-180 whitespace-nowrap leading-none">
            MAYANKV
          </span>
        </motion.div>

        {/* Draggable clasp + card assembly */}
        <motion.div
          ref={cardBoundsRef}
          drag={!shouldReduceMotion}
          dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
          dragElastic={0.48}
          dragSnapToOrigin
          dragTransition={{ bounceStiffness: 185, bounceDamping: 14 }}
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
            marginTop: REST_STRAP_LENGTH - 3,
            x: rawDragX,
            y: rawDragY,
            rotate: shouldReduceMotion ? 0 : cardSwingRotate,
            transformOrigin: "50% 0%",
          }}
          whileTap={
            shouldReduceMotion ? undefined : { cursor: "grabbing", scale: 1.01 }
          }
          className="relative z-20 flex flex-col items-center w-full cursor-grab"
        >
          {/* Minimal matte metal clasp */}
          <div aria-hidden="true" className="flex flex-col items-center z-30">
            <div className="w-6 h-2.5 rounded-[2px] bg-gradient-to-b from-zinc-300 via-zinc-400 to-zinc-600 dark:from-zinc-400 dark:via-zinc-600 dark:to-zinc-800 border border-zinc-400/40 shadow-sm" />
            <div className="w-4 h-4 rounded-full border-[2px] border-zinc-400 dark:border-zinc-500 -mt-1 bg-transparent" />
            <div className="w-2.5 h-3.5 rounded-[2px] bg-gradient-to-b from-zinc-300 to-zinc-500 dark:from-zinc-500 dark:to-zinc-700 -mt-1.5 border border-zinc-400/30 shadow-sm" />
          </div>

          {/* 3D tilt + flip wrapper */}
          <motion.div
            style={{
              rotateX: shouldReduceMotion ? 0 : tiltX,
              rotateY: shouldReduceMotion ? 0 : tiltY,
              transformStyle: "preserve-3d",
            }}
            className="relative -mt-2 w-full"
          >
            <motion.div
              animate={{ rotateY: flipped ? 180 : 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 165, damping: 20 }
              }
              style={{ transformStyle: "preserve-3d" }}
              className="relative w-full"
            >
              {/* ════════════ FRONT FACE ════════════ */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 6%, transparent) 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
                className={`relative w-full rounded-2xl bg-card text-card-foreground border border-border/90 shadow-[0_28px_65px_-20px_rgba(0,0,0,0.28)] dark:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] overflow-hidden ${
                  flipped ? "pointer-events-none" : "pointer-events-auto"
                }`}
              >
                {/* Razor-thin top accent hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/75 to-transparent"
                />

                {/* Soft inner hairline highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[1px] rounded-[15px] border border-white/40 dark:border-white/[0.06]"
                />

                {/* Pointer-tracked monochrome specular sheen */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      background: sheenBackground,
                      opacity: sheenOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 z-30"
                  />
                )}

                {/* Minimal recessed punch slot */}
                <div className="flex justify-center pt-4 pb-3.5">
                  <div className="w-12 h-2.5 rounded-full bg-background border border-border shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
                </div>

                {/* Editorial portrait frame */}
                <div className="px-4">
                  <div className="relative w-full aspect-[4/4.7] rounded-xl overflow-hidden bg-secondary ring-1 ring-inset ring-black/10 dark:ring-white/10">
                    <Image
                      src="/assets/image.jpeg"
                      alt="Mayank Verma"
                      fill
                      sizes="(max-width: 640px) 90vw, 372px"
                      className="object-cover object-top pointer-events-none"
                      draggable={false}
                      priority
                    />
                    {/* Gentle natural bottom vignette */}
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/25 to-transparent pointer-events-none"
                    />
                  </div>
                </div>

                {/* Quiet minimalist caption footer */}
                <div className="px-5 py-5 flex items-end justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-sans text-[1.15rem] font-semibold tracking-tight text-foreground leading-tight truncate">
                      Mayank Verma
                    </p>
                    <p className="font-mono text-[10px] tracking-[0.14em] uppercase text-muted-foreground mt-1">
                      IIIT Kottayam &middot; &apos;27
                    </p>
                  </div>

                  <div className="flex flex-col items-end shrink-0">
                    <span className="font-serif italic text-xl leading-none text-primary">
                      MV
                    </span>
                    <span className="font-mono text-[9px] tracking-[0.2em] text-muted-foreground/70 mt-1">
                      NO. 004
                    </span>
                  </div>
                </div>
              </div>

              {/* ════════════ BACK FACE ════════════ */}
              <div
                style={{
                  backfaceVisibility: "hidden",
                  transform: "rotateY(180deg)",
                  backgroundImage:
                    "radial-gradient(circle at 1px 1px, color-mix(in srgb, var(--foreground) 6%, transparent) 1px, transparent 0)",
                  backgroundSize: "18px 18px",
                }}
                className={`absolute inset-0 w-full h-full rounded-2xl bg-card text-card-foreground border border-border/90 shadow-[0_28px_65px_-20px_rgba(0,0,0,0.28)] dark:shadow-[0_32px_80px_-20px_rgba(0,0,0,0.9)] overflow-hidden flex flex-col justify-between ${
                  flipped ? "pointer-events-auto" : "pointer-events-none"
                }`}
              >
                {/* Razor-thin top accent hairline */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-primary/75 to-transparent"
                />

                {/* Soft inner hairline highlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[1px] rounded-[15px] border border-white/40 dark:border-white/[0.06]"
                />

                {/* Pointer-tracked monochrome specular sheen */}
                {!shouldReduceMotion && (
                  <motion.div
                    aria-hidden="true"
                    style={{
                      background: sheenBackground,
                      opacity: sheenOpacity,
                    }}
                    className="pointer-events-none absolute inset-0 z-30"
                  />
                )}

                {/* Faint embossed monogram watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 flex items-center justify-center font-serif italic text-[11rem] leading-none text-foreground/[0.03] select-none"
                >
                  MV
                </span>

                {/* Top slot + quiet label */}
                <div className="relative z-10 px-6 pt-4">
                  <div className="flex justify-center pb-5">
                    <div className="w-12 h-2.5 rounded-full bg-background border border-border shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
                  </div>
                  <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.22em] text-muted-foreground/75">
                    <span className="text-primary/85">NO. 004</span>
                    <span>Note</span>
                  </div>
                </div>

                {/* Centered editorial quote */}
                <figure className="relative z-10 px-8 text-center flex flex-col items-center">
                  <blockquote className="font-serif italic text-[2rem] sm:text-[2.2rem] leading-[1.2] tracking-[-0.01em] text-foreground">
                    <span className="text-primary/80">&ldquo;</span>Anyone can ship a demo. The craft is what holds up
                    afterwards.<span className="text-primary/80">&rdquo;</span>
                  </blockquote>
                  <div
                    aria-hidden="true"
                    className="w-8 h-px bg-primary/80 my-6"
                  />
                  <figcaption className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                    Mayank Verma
                  </figcaption>
                </figure>

                {/* Quiet bottom route / signature line */}
                <div className="relative z-10 px-6 py-5 border-t border-border/60 flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground/75">
                  <span>KOT &rarr; COK &middot; 2023&ndash;2027</span>
                  <span className="lowercase tracking-[0.1em] text-primary/85">mayankv.me</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Quiet interaction hint + accessible flip trigger */}
      <div className="mt-4 flex items-center gap-2.5">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/65">
          {shouldReduceMotion ? "Click to turn" : "Drag · Click to turn"}
        </span>
        <button
          type="button"
          onClick={() => setFlipped((prev) => !prev)}
          aria-label={
            flipped ? "Show front of card" : "Turn card to view quote"
          }
          className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border/80 bg-card text-muted-foreground hover:text-foreground hover:border-foreground/30 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <RotateCw
            className={`w-3 h-3 transition-transform duration-300 ${
              flipped ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>
    </div>
  );
}
