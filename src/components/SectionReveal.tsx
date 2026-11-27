"use client";

import { motion, useReducedMotion } from "framer-motion";

export function SectionReveal({
  children,
  className,
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  className: string;
  id: string;
  labelledBy: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.section
      className={className}
      id={id}
      aria-labelledby={labelledBy}
      initial={reduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: reduced ? 0 : 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.section>
  );
}
