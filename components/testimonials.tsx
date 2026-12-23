"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import { Reveal } from "./reveal";
export function Testimonials() {
  const [active, setActive] = useState(0);
  const [stageHeight, setStageHeight] = useState<number>();
  const slideRefs = useRef<(HTMLElement | null)[]>([]);
  const reduced = useReducedMotion();
  useEffect(() => {
    // Community notes have different lengths. Reserve their natural height,
    // including after fonts load or the viewport changes, without clipping text.
    const measure = () => {
      const height = Math.ceil(Math.max(...slideRefs.current.map((slide) => slide?.offsetHeight ?? 0)));
      if (height > 0) setStageHeight(height);
    };
    const observer = new ResizeObserver(measure);
    slideRefs.current.forEach((slide) => { if (slide) observer.observe(slide); });
    measure();
    return () => observer.disconnect();
  }, []);
  return (
    <section className="section testimonials-section">
      <div className="shell">
        <SectionHeading
          title="A note from the community."
          subtitle="Notes from Felicia Huang and Amanda Saunders on mentorship, feedback, and building with purpose."
        />
      </div>
      <Reveal>
        <motion.div
          className="testimonial-stage"
          style={{ height: stageHeight }}
          onPanEnd={(_, info) => {
            if (Math.abs(info.offset.x) > 50)
              setActive(
                (active + (info.offset.x < 0 ? 1 : -1) + testimonials.length) %
                  testimonials.length,
              );
          }}
          aria-roledescription="carousel"
          aria-label="Community testimonial"
        >
          {testimonials.map((t, i) => {
            let position = (i - active + testimonials.length) % testimonials.length;
            if (testimonials.length > 1 && position === testimonials.length - 1)
              position = -1;
            return (
              <motion.figure
                key={t.name}
                ref={(element) => { slideRefs.current[i] = element; }}
                style={{ height: "auto" }}
                aria-hidden={i !== active}
                initial={false}
                animate={{
                  x: `${position * 112}%`,
                  rotateY: position * 25,
                  scale: position === 0 ? 1 : 0.85,
                  opacity: position === 0 ? 1 : 0.25,
                }}
                transition={reduced ? { duration: 0 } : {
                  type: "spring",
                  stiffness: 200,
                  damping: 30,
                }}
              >
                <div className="testimonial-person">
                  <div className="testimonial-photo">
                    <Image
                      src={t.image}
                      alt={t.name}
                      fill
                      sizes="280px"
                      className="cover"
                    />
                  </div>
                  <figcaption>
                    <h3>{t.name}</h3>
                    <p>{t.role}</p>
                  </figcaption>
                </div>
                <blockquote>
                  <span aria-hidden="true">”</span>
                  <div style={{ whiteSpace: "pre-line" }}>{t.quote}</div>
                </blockquote>
              </motion.figure>
            );
          })}
        </motion.div>
      </Reveal>
      <div className="testimonial-pagination">
        {testimonials.map((t, i) => (
          <button
            key={t.name}
            aria-label={`Show testimonial ${i + 1}`}
            aria-pressed={active === i}
            onClick={() => setActive(i)}
          >
            <span className={active === i ? "dot active" : "dot"} />
          </button>
        ))}
      </div>
      <span className="sr-only" aria-live="polite">
        {testimonials[active].name}
      </span>
    </section>
  );
}
