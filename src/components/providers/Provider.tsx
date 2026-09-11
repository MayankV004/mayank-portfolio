"use client";

import { MotionConfig } from "framer-motion";
import { SmoothScrollProvider } from "./SmoothScrollProvider";

export function Provider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScrollProvider>
        {children}
      </SmoothScrollProvider>
    </MotionConfig>
  );
}
