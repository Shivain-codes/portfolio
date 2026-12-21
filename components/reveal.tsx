"use client";

import { ReactNode, useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 40 }}
      animate={inView || reduceMotion ? { opacity: 1, y: 0 } : {}}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 30,
        mass: 1,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}

function RevealWord({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const color = useTransform(progress, range, ["#b3b3b3", "#000000"]);
  return (
    <motion.span className="inline-block" style={{ color }}>
      {children}
    </motion.span>
  );
}

export function WordReveal({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.25"],
  });
  const words = text.split(" ");

  return (
    <p ref={ref} className={className}>
      {reduceMotion
        ? text
        : words.map((word, index) => {
            const start = index / words.length;
            const end = start + 1 / words.length;
            return (
              <RevealWord
                key={`${word}-${index}`}
                progress={scrollYProgress}
                range={[start, end]}
              >
                {`${word}\u00A0`}
              </RevealWord>
            );
          })}
    </p>
  );
}

export function HeadingReveal({ text }: { text: string }) {
  const reduced = useReducedMotion();
  return (
    <motion.h2
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      aria-label={text}
    >
      {text.split(" ").map((word, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          className="heading-word"
          variants={{
            hidden: { opacity: reduced ? 1 : 0, y: reduced ? 0 : 10 },
            visible: { opacity: 1, y: 0 },
          }}
          transition={{
            type: "spring",
            stiffness: 200,
            damping: 40,
            delay: reduced ? 0 : i * 0.05,
          }}
        >
          {word}{" "}
        </motion.span>
      ))}
    </motion.h2>
  );
}
