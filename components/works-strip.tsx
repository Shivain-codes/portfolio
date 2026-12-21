"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Reveal } from "./reveal";
import { projects } from "@/lib/data";
const featuredProjects = projects.slice(0, 4);

export function WorksStrip({
  progress,
  sidesVisible,
  controlsVisible,
}: {
  progress: MotionValue<number>;
  sidesVisible: boolean;
  controlsVisible: boolean;
}) {
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(() => progress.get() > 0.6);
  const [deckWidth, setDeckWidth] = useState(0);
  const deckRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);
  const reduced = useReducedMotion();
  const scale = useTransform(progress, [0, 1], [0.5, 1]);
  const opacity = useTransform(progress, [0, 1], [0, 1]);
  useMotionValueEvent(progress, "change", (v) => setVisible(v > 0.6));
  useEffect(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const measure = () => setDeckWidth(deck.clientWidth);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(deck);
    return () => observer.disconnect();
  }, []);
  const projectIndex = (index: number) =>
    ((index % featuredProjects.length) + featuredProjects.length) % featuredProjects.length;
  const selected = featuredProjects[projectIndex(active)];
  const select = (index: number) => setActive(index);
  const activeWidth = deckWidth * (deckWidth < 810 ? 0.84 : 0.4);
  const sideWidth = deckWidth * 0.38;
  const activeHeight = activeWidth / 1.33;
  const sideHeight = sideWidth / 1.33;
  const activeLeft = (deckWidth - activeWidth) / 2;
  const showSides = sidesVisible || reduced;
  const showControls = controlsVisible || reduced;
  return (
    <motion.div
      className="work-stage"
      style={
        reduced
          ? undefined
          : { scale, opacity, pointerEvents: visible ? "auto" : "none" }
      }
      inert={!visible && !reduced}
      aria-label="Featured projects"
    >
      <motion.div
        ref={deckRef}
        className="project-deck"
        style={deckWidth ? { height: activeHeight } : undefined}
        animate={{ x: 0 }}
        drag={reduced ? false : "x"}
        dragElastic={0.12}
        dragMomentum={false}
        dragSnapToOrigin
        onDragStart={() => { dragging.current = true; }}
        onDragEnd={(_, info) => {
          window.setTimeout(() => { dragging.current = false; }, 0);
          if (info.offset.x < -70 || info.velocity.x < -450) select(active + 1);
          else if (info.offset.x > 70 || info.velocity.x > 450) select(active - 1);
        }}
        onClickCapture={(event) => {
          if (dragging.current) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
      >
        {[-2, -1, 0, 1, 2].map((position) => {
          const p = featuredProjects[projectIndex(active + position)];
          const isActive = position === 0;
          const isSide = Math.abs(position) === 1;
          const cardLeft = isActive ? activeLeft : position < 0
            ? activeLeft + position * (sideWidth + 24)
            : activeLeft + activeWidth + 24 + (position - 1) * (sideWidth + 24);
          return (
            <motion.div
              className="showcase-card"
              key={active + position}
              initial={false}
              style={{ left: 0, pointerEvents: isActive || (isSide && showSides) ? "auto" : "none" }}
              animate={{
                x: cardLeft + (isSide && !showSides ? Math.sign(position) * 20 : 0),
                y: isActive ? 0 : (activeHeight - sideHeight) / 2,
                width: isActive ? activeWidth : sideWidth,
                height: isActive ? activeHeight : sideHeight,
                scale: isActive ? 1 : 0.88,
                opacity: isActive ? 1 : isSide && showSides ? 0.85 : 0,
                rotateY: isActive ? 0 : position < 0 ? -10 : 10,
              }}
              transition={{ duration: reduced ? 0 : 0.5, ease: "easeInOut" }}
              aria-hidden={!isActive && (!isSide || !showSides)}
            >
              {isActive ? (
                <Link href={`/work/${p.slug}`} draggable={false}>
                  <div className="showcase-image">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      sizes="(max-width:809.98px) 84vw, 40vw"
                      className="cover"
                      draggable={false}
                    />
                  </div>
                </Link>
              ) : (
                <button
                  className="showcase-side"
                  onClick={() => select(active + position)}
                  tabIndex={isSide && showSides ? 0 : -1}
                  aria-label={position < 0 ? "Previous work" : "Next work"}
                >
                  <Image
                    src={p.image}
                    alt={p.title}
                    fill
                    sizes="38vw"
                    className="cover"
                    draggable={false}
                  />
                </button>
              )}
            </motion.div>
          );
        })}
      </motion.div>
      <div className="showcase-caption" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -10 }}
            transition={{ duration: reduced ? 0 : 0.5, ease: "easeInOut" }}
          >
            <h2>{selected.title}</h2>
            <p>{selected.description}</p>
          </motion.div>
        </AnimatePresence>
      </div>
      <motion.div
        className="showcase-controls"
        initial={false}
        animate={{ opacity: showControls ? 1 : 0, y: showControls ? 0 : 40 }}
        transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 30 }}
        inert={!showControls}
        style={{ pointerEvents: showControls ? "auto" : "none" }}
      >
        <button
          onClick={() => select(active - 1)}
          aria-label="Previous project"
        >
          <ArrowLeft size={15} />
        </button>
        <button onClick={() => select(active + 1)} aria-label="Next project">
          <ArrowRight size={15} />
        </button>
      </motion.div>
    </motion.div>
  );
}

export function MobileWorks() {
  return (
    <section className="mobile-work-list" aria-label="Featured projects">
      {projects.slice(0, 4).map((p) => (
        <Reveal key={p.slug}>
          <Link href={`/work/${p.slug}`}>
            <div className="mobile-project-image">
              <Image
                src={p.image}
                alt={p.label}
                fill
                sizes="(max-width:809.98px) 90vw, 45vw"
                className="cover"
              />
            </div>
            <div className="mobile-project-info">
              <div>
                <h2>{p.title}</h2>
                <span>
                  {p.category} · {p.year}
                </span>
              </div>
              <p>{p.description}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </section>
  );
}
