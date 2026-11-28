"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

const RESUME_URL =
  "https://drive.google.com/file/d/1thF853jaJaXK6nsH65hanLiOKC2PqJF2/view?usp=sharing";

export function ResumeButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.a
      href={RESUME_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative inline-flex h-12 overflow-hidden rounded-sm p-[1px] focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-background group shadow-[0_0_15px_rgba(0,255,135,0.25)] hover:shadow-[0_0_25px_rgba(0,255,135,0.5)] transition-all duration-300"
      whileTap={{ scale: 0.95 }}
    >
      {/* ── Spinning Cyber Lime Gradient Accent Border ── */}
      <span className="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#00FF87_0%,#ffffff_35%,#059669_70%,#00FF87_100%)] opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

      {/* ── Inner Background and Content ── */}
      <span className="relative flex h-full w-full items-center justify-center gap-2 rounded-sm bg-primary px-6 text-sm font-syne font-bold text-primary-foreground transition-all duration-300 group-hover:bg-primary/90">
        <span className="tracking-wide">Resume</span>
        
        <div className="relative h-4 w-4 overflow-hidden flex items-center justify-center text-primary-foreground">
          <motion.div
            initial={false}
            animate={{ 
              y: isHovered ? -20 : 0,
              opacity: isHovered ? 0 : 1
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute text-primary-foreground"
          >
            <Download size={16} strokeWidth={2.2} />
          </motion.div>
          
          <motion.div
            initial={false}
            animate={{ 
              y: isHovered ? 0 : 20,
              opacity: isHovered ? 1 : 0
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="absolute text-primary-foreground"
          >
            <ArrowRight size={16} strokeWidth={2.2} />
          </motion.div>
        </div>
      </span>
    </motion.a>
  );
}
