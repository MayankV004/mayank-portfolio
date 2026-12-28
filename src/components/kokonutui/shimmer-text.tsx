"use client";

/**
 * @author: @dorianbaffier
 * @description: Shimmer Text
 * @version: 1.0.0
 * @date: 2025-06-26
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Text_01Props {
  text?: string;
  className?: string;
  children?: React.ReactNode;
}

export default function ShimmerText({
  text,
  className,
  children,
}: Text_01Props) {
  return (
    <div className="flex">
      <motion.div
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          animate={{
            backgroundPosition: ["200% center", "-200% center"],
          }}
          className={cn(
            "bg-[length:200%_100%] bg-gradient-to-r from-neutral-950 via-neutral-300 to-neutral-950 bg-clip-text font-bold text-transparent dark:from-white dark:via-neutral-400 dark:to-white inline-block",
            className
          )}
          transition={{
            duration: 2.5,
            ease: "linear",
            repeat: Number.POSITIVE_INFINITY,
          }}
        >
          {children || text}
        </motion.h1>
      </motion.div>
    </div>
  );
}
