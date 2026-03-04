"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  spring?: boolean;
}

const directionOffset = {
  up: { y: 40, x: 0 },
  down: { y: -40, x: 0 },
  left: { x: 40, y: 0 },
  right: { x: -40, y: 0 },
};

const springBouncy = { type: "spring" as const, stiffness: 150, damping: 12, mass: 0.8 };
const easeOut = { duration: 0.6, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] };

export default function ScrollReveal({
  children,
  className = "",
  delay = 0,
  direction = "up",
  spring = false,
}: ScrollRevealProps) {
  const offset = directionOffset[direction];

  return (
    <motion.div
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        ...(spring ? springBouncy : easeOut),
        delay,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
