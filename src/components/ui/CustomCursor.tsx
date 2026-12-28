"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-interactive]';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const followerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const follower = followerRef.current;
    if (!cursor || !follower) return;

    const finePointerQuery = window.matchMedia("(pointer: fine)");
    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!finePointerQuery.matches || reducedMotionQuery.matches) {
      cursor.style.display = "none";
      follower.style.display = "none";
      return;
    }

    cursor.style.display = "block";
    follower.style.display = "block";
    gsap.set([cursor, follower], { opacity: 0 });

    const cursorX = gsap.quickTo(cursor, "x", { duration: 0.1, ease: "power3" });
    const cursorY = gsap.quickTo(cursor, "y", { duration: 0.1, ease: "power3" });
    const followerX = gsap.quickTo(follower, "x", {
      duration: 0.5,
      ease: "power3",
    });
    const followerY = gsap.quickTo(follower, "y", {
      duration: 0.5,
      ease: "power3",
    });

    let visible = false;
    let isInteractive = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!visible) {
        visible = true;
        gsap.to([cursor, follower], { opacity: 1, duration: 0.2 });
      }
      cursorX(e.clientX);
      cursorY(e.clientY);
      followerX(e.clientX);
      followerY(e.clientY);
    };

    const handleMouseLeave = () => {
      visible = false;
      gsap.to([cursor, follower], { opacity: 0, duration: 0.25 });
    };

    const handlePointerOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const matches = Boolean(target?.closest(INTERACTIVE_SELECTOR));
      if (matches && !isInteractive) {
        isInteractive = true;
        gsap.to(cursor, { scale: 1.5, duration: 0.2 });
        gsap.to(follower, { scale: 0.5, opacity: 0, duration: 0.2 });
      } else if (!matches && isInteractive) {
        isInteractive = false;
        gsap.to(cursor, { scale: 1, duration: 0.2 });
        gsap.to(follower, {
          scale: 1,
          opacity: visible ? 1 : 0,
          duration: 0.2,
        });
      }
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("pointerover", handlePointerOver, {
      passive: true,
    });

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("pointerover", handlePointerOver);
    };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-3 h-3 bg-white rounded-full pointer-events-none z-[10000] mix-blend-difference hidden"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={followerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-8 h-8 border border-primary/60 shadow-[0_0_12px_rgba(0,255,135,0.3)] rounded-full pointer-events-none z-[9999] hidden"
        style={{ transform: "translate(-50%, -50%)" }}
      />
    </>
  );
}
