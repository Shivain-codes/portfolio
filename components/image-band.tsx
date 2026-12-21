"use client";

import { useRef, type ReactNode } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import "./image-band.css";

const bannerWidth = 1798;
const bannerHeight = 875;

export function ImageBand({ children }: { children: ReactNode }) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    // Keep the full-screen image pinned while the next section scrolls into view.
    offset: ["start start", "start -100vh"],
  });
  const left = useTransform(scrollYProgress, [0, 1], ["0%", "-100%"]);
  const right = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const scale = useTransform(scrollYProgress, [0, 0.8], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 0.8], [-80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.65], [0, 1]);

  return (
    <div ref={sceneRef} id="ai-builders" className="image-pricing-scene builders-scene">
      <div
        className="builders-banner"
        role="img"
        aria-label="AI, Code & Community — Building intelligent systems. Sharing the journey. With Shivain Gupta. Black-and-white portrait on a blue, purple, and yellow background."
      >
        {(["left", "right"] as const).map((side) => (
          <motion.div
            key={side}
            className={`builders-banner-half builders-banner-${side}`}
            style={reducedMotion ? undefined : { x: side === "left" ? left : right }}
            aria-hidden="true"
          >
            <Image
              src="/images/banners/ai-code-community-shivain.png"
              alt=""
              width={bannerWidth}
              height={bannerHeight}
              sizes="100vw"
            />
          </motion.div>
        ))}
      </div>
      <motion.div
        className="builders-content-reveal"
        style={reducedMotion ? undefined : { scale, y, opacity }}
      >
        {children}
      </motion.div>
    </div>
  );
}
