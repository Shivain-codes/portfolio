"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/lib/data";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";
import "./services.css";

export function Services() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [focused, setFocused] = useState<number | null>(null);
  const reduced = useReducedMotion();
  const transition = reduced
    ? { duration: 0 }
    : { type: "spring" as const, stiffness: 200, damping: 30, mass: 1 };

  return (
    <section id="service" className="section shell services-section">
      <SectionHeading
        title="What I work on."
        subtitle="From software engineering and machine learning to enterprise automation and quantitative research."
        align="center"
      />
      <div className="services-grid">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.06}>
            <article
              className="service-card"
              data-expanded={hovered === i || focused === i}
              tabIndex={0}
              aria-labelledby={`service-title-${i}`}
              aria-describedby={`service-description-${i}`}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setHovered(i);
              }}
              onPointerLeave={() => setHovered(null)}
              onFocus={() => setFocused(i)}
              onBlur={() => setFocused(null)}
            >
              <motion.div
                layout
                className="service-image"
                style={{ backgroundColor: s.imageBackground }}
                transition={transition}
              >
                <Image
                  src={s.image}
                  alt={s.imageAlt ?? s.title}
                  fill
                  sizes="(max-width:809.98px) 45vw, (max-width:1199.98px) 24vw, 24vw"
                  className="cover"
                  style={{ objectFit: s.imageFit, objectPosition: s.imagePosition }}
                />
              </motion.div>
              <motion.div layout="position" className="service-details" transition={transition}>
                <motion.div layout="position" className="service-copy" transition={transition}>
                  <h3 id={`service-title-${i}`}>{s.title}</h3>
                  <p id={`service-description-${i}`}>{s.description}</p>
                </motion.div>
                <motion.div layout="position" className="timeline" transition={transition}>
                  <span>Focus</span> {s.timeline}
                </motion.div>
              </motion.div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
