"use client";

import { motion } from "motion/react";
import { useMotionPreference } from "@/lib/useMotionPreference";
import type { Transition } from "motion/react";
import { cn } from "@/lib/utils";

const EASE = [0.22, 1, 0.36, 1] as const;

interface AnimatedTextProps {
  text: string;
  /** Animate per word (default) or per character. */
  by?: "word" | "char";
  className?: string;
  /** Seconds between each unit. */
  stagger?: number;
  delay?: number;
  /** Animate on scroll into view (default) or immediately on mount. */
  trigger?: "view" | "mount";
  as?: "span" | "h1" | "h2" | "h3" | "p" | "div";
}

/**
 * Splits text into words or characters and reveals them in sequence.
 * Under prefers-reduced-motion the text renders plainly, with no animation
 * and no extra wrapper elements.
 */
export function AnimatedText({
  text,
  by = "word",
  className,
  stagger = 0.045,
  delay = 0,
  trigger = "view",
  as = "span",
}: AnimatedTextProps) {
  const reduce = useMotionPreference();
  const Tag = as;

  if (reduce) return <Tag className={className}>{text}</Tag>;

  const MotionTag = motion[as];
  const units = by === "char" ? Array.from(text) : text.split(" ");

  const transition: Transition = {
    staggerChildren: stagger,
    delayChildren: delay,
  };

  return (
    <MotionTag
      className={className}
      initial="hidden"
      {...(trigger === "view"
        ? { whileInView: "show", viewport: { once: true, margin: "-70px" } }
        : { animate: "show" })}
      transition={transition}
      aria-label={text}
    >
      {units.map((unit, i) => (
        <span
          key={`${unit}-${i}`}
          aria-hidden
          // inline-block keeps the clip working; the trailing space is a
          // separate node so words still wrap naturally.
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "0.9em", opacity: 0 },
              show: { y: 0, opacity: 1 },
            }}
            transition={{ duration: 0.65, ease: EASE }}
          >
            {unit === " " ? "\u00A0" : unit}
          </motion.span>
          {by === "word" && i < units.length - 1 && "\u00A0"}
        </span>
      ))}
    </MotionTag>
  );
}

/** Fades and lifts a block of children in sequence with its siblings. */
export function Stagger({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const reduce = useMotionPreference();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-70px" }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useMotionPreference();
  if (reduce) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={cn(className)}
      variants={{
        hidden: { opacity: 0, y: 16 },
        show: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
