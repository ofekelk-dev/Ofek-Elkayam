import type { ReactNode } from "react";
import { motion } from "motion/react";
import { motion as motionTokens } from "@/theme/tokens";

/** Fades content up into view once, when it scrolls into the viewport. */
export function FadeIn({
  children,
  delay = 0,
  y = 24,
  duration = 0.7,
}: {
  children: ReactNode;
  delay?: number;
  /** Starting vertical offset in px */
  y?: number;
  duration?: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration, delay, ease: motionTokens.ease }}
    >
      {children}
    </motion.div>
  );
}
