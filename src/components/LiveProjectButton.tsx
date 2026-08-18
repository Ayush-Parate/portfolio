/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

interface LiveProjectButtonProps {
  className?: string;
  href?: string;
}

export default function LiveProjectButton({ className = "", href }: LiveProjectButtonProps) {
  if (href) {
    return (
      <motion.a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.05, backgroundColor: "rgba(215, 226, 234, 0.1)" }}
        whileTap={{ scale: 0.95 }}
        className={`inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] cursor-pointer transition-all ${className}`}
      >
        Live Project
      </motion.a>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05, backgroundColor: "rgba(215, 226, 234, 0.1)" }}
      whileTap={{ scale: 0.95 }}
      className={`rounded-full border-2 border-[#D7E2EA] px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base font-medium uppercase tracking-widest text-[#D7E2EA] cursor-pointer transition-all ${className}`}
    >
      Live Project
    </motion.button>
  );
}

