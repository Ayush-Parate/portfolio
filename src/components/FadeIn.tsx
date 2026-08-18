/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useInView, Variant } from "motion/react";
import React, { useRef, ReactNode, ElementType, useMemo } from "react";

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  duration?: number;
  x?: number;
  y?: number;
  className?: string;
  as?: ElementType;
  key?: React.Key;
}

const componentCache = new Map<ElementType, any>();

function getMotionComponent(as: ElementType) {
  if (!componentCache.has(as)) {
    componentCache.set(as, motion.create(as));
  }
  return componentCache.get(as);
}

export default function FadeIn({
  children,
  delay = 0,
  duration = 0.7,
  x = 0,
  y = 30,
  className = "",
  as = "div",
}: FadeInProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "50px" });

  const Component = useMemo(() => getMotionComponent(as), [as]);

  const variants: Record<string, Variant> = {
    hidden: { opacity: 0, x, y },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration,
        delay,
        ease: [0.25, 0.1, 0.25, 1],
      },
    },
  };

  return (
    <Component
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
    >
      {children}
    </Component>
  );
}
