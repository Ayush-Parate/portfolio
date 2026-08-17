import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const ROLES = [
  "TypeScript Expert",
  "Networking Expert",
  "Developer",
  "Designer",
  "Entrepreneur",
  "Youtuber",
  "Founder",
  "Freelancer",
  "and many more"
];

export default function TypingRoles({ align = "center", size = "small" }: { align?: "left" | "center" | "right", size?: "small" | "large" }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % ROLES.length);
    }, 2500);
    return () => clearInterval(timer);
  }, []);

  const alignmentClass = align === "left" ? "justify-start text-left" : align === "right" ? "justify-end text-right" : "justify-center text-center";
  const sizeClass = size === "large" ? "text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-black" : "text-[10px] md:text-xs font-medium";

  return (
    <div className={`h-[90px] sm:h-[110px] md:h-[140px] lg:h-[160px] overflow-hidden flex items-center ${alignmentClass} ml-8 md:ml-12 relative z-50`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className={`text-white !opacity-100 uppercase tracking-tighter inline-block drop-shadow-md leading-tight py-6 ${sizeClass}`}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}
