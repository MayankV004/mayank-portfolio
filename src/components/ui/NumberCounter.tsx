"use client";

import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { gsap } from "@/lib/gsap";

interface NumberCounterProps {
  value: number;
  duration?: number;
  className?: string;
}

export function NumberCounter({
  value,
  duration = 1.6,
  className = "",
}: NumberCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const prevValueRef = useRef(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;

    const target = { val: prevValueRef.current };
    tweenRef.current?.kill();

    tweenRef.current = gsap.to(target, {
      val: value,
      duration,
      ease: "power2.out",
      onUpdate: () => {
        prevValueRef.current = target.val;
        el.textContent = Math.floor(target.val).toString();
      },
      onComplete: () => {
        el.textContent = value.toString();
        prevValueRef.current = value;
      },
    });

    return () => {
      tweenRef.current?.kill();
    };
  }, [inView, value, duration]);

  return (
    <span ref={ref} className={className}>
      0
    </span>
  );
}
