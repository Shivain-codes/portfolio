"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  animate,
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
export function RotatingRole() {
  const [index, setIndex] = useState(0);
  const reduced = useReducedMotion();
  const roles = [
    "a Software Engineer.",
    "an AI/ML Builder.",
    "a Quantitative Researcher.",
  ];
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(
      () => setIndex((v) => (v + 1) % roles.length),
      2550,
    );
    return () => clearInterval(timer);
  }, [reduced]);
  return (
    <span className="rotating-role">
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{
            duration: reduced ? 0 : 0.55,
            ease: [0.44, 0, 0.56, 1],
          }}
        >
          {roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
export function ExperienceReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "start 0.5"],
  });
  const rotateX = useTransform(scrollYProgress, [0, 1], [-60, 0]);
  return (
    <div ref={ref} className="experience-perspective">
      <motion.div
        style={
          reduced
            ? undefined
            : {
                rotateX,
                opacity: scrollYProgress,
                transformOrigin: "center top",
              }
        }
      >
        {children}
      </motion.div>
    </div>
  );
}
export function AnimatedStat({
  start,
  end,
  prefix = "",
  suffix = "",
  label,
}: {
  start: number;
  end: number;
  prefix?: string;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [value, setValue] = useState(start);
  useEffect(() => {
    if (!visible) return;
    const control = animate(start, end, {
      duration: reduced ? 0 : 1,
      type: "spring",
      bounce: 0,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => control.stop();
  }, [visible, reduced, start, end]);
  return (
    <div ref={ref}>
      <strong aria-label={`${prefix}${end}${suffix}`}>
        <span aria-hidden="true">
          {prefix}
          {value}
          {suffix}
        </span>
      </strong>
      <p>{label}</p>
    </div>
  );
}
export function ParallaxImage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  return (
    <div ref={ref} className="about-wide-image">
      <motion.div
        className="parallax-inner"
        style={reduced ? undefined : { y }}
      >
        {children}
      </motion.div>
    </div>
  );
}
