"use client";
import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, NotebookText } from "lucide-react";
import { WorksStrip } from "./works-strip";
export function Hero() {
  // A sticky element's offset changes as it sticks. Measure from a sibling that
  // stays in normal document flow so mobile scaling and anchor links stay stable.
  const ref = useRef<HTMLDivElement>(null);
  const fullWorkRef = useRef<HTMLDivElement>(null);
  const sidesVisible = useInView(fullWorkRef);
  const controlsVisible = useInView(fullWorkRef, { amount: 1 });
  const reduced = useReducedMotion();
  // The reference uses two viewport-long triggers, then a 600px viewing area.
  const { scrollYProgress: split } = useScroll({
    target: ref,
    offset: ["start start", "start -100vh"],
  });
  const { scrollYProgress: reveal } = useScroll({
    target: ref,
    offset: ["start -100vh", "start -200vh"],
  });
  const backgroundY = useTransform(split, [0, 1], ["0%", "-100%"]);
  const frontX = useTransform(() => -500 * split.get() - 500 * reveal.get());
  const backX = useTransform(() => 500 * split.get() + 500 * reveal.get());
  const opacity = useTransform(reveal, [0, 1], [1, 0]);
  const { scrollYProgress: mobileProgress } = useScroll({
    target: ref,
    offset: ["start start", "start -300vh"],
  });
  const mobileScale = useTransform(mobileProgress, [0, 1], [1, 0.5]);
  const scrollOpacity = useTransform(reveal, [0.8, 1], [1, 0]);
  return (
    <>
      <div ref={ref} style={{ position: "relative", height: 0 }} aria-hidden="true">
        <div id="work" className="work-anchor" />
        <div
          ref={fullWorkRef}
          style={{
            position: "absolute",
            top: "300svh",
            height: 100,
            width: "100%",
            pointerEvents: "none",
          }}
        />
      </div>
    <section id="home" className="opening-scene">
      <div className="opening-stage">
        <video
          className="scene-video"
          autoPlay={!reduced}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/folira/work-poster.png"
          aria-hidden="true"
        >
          <source src="/folira/work.mp4" type="video/mp4" />
        </video>
        <div className="work-shade" />
        <motion.div
          className="hero-background"
          style={reduced ? undefined : { y: backgroundY }}
        >
          <video
            className="scene-video"
            autoPlay={!reduced}
            muted
            loop
            playsInline
            preload="metadata"
            poster="/folira/hero-poster.png"
            aria-hidden="true"
          >
            <source src="/folira/hero.mp4" type="video/mp4" />
          </video>
          <div className="crosses" aria-hidden="true">
            {Array.from({ length: 7 }, (_, i) => (
              <span key={i}>+</span>
            ))}
          </div>
        </motion.div>
        <motion.div
          className="hero-stage"
          style={reduced ? undefined : { opacity }}
        >
          <motion.div
            className="hero-deck"
            style={{ "--mobile-scale": mobileScale } as never}
          >
            <motion.div
              className="hero-back"
              style={reduced ? { rotate: 4 } : { x: backX, rotate: 4 }}
              aria-hidden="true"
            >
              <Image
                src="/folira/1vBuykJeAiLWRMSdY1dQptRSo.png"
                alt=""
                fill
                loading="eager"
                sizes="400px"
                className="cover"
              />
            </motion.div>
            <motion.div
              className="hero-front-position"
              style={reduced ? undefined : { x: frontX, rotate: -4 }}
            >
              <motion.article
                className="hero-front"
                initial={false}
              >
                <div className="hero-photo">
                  <Image
                    src="/images/shivain-gupta-full.webp"
                    alt="Shivain Gupta"
                    fill
                    preload
                    sizes="(max-width:600px) 88vw, 400px"
                    className="cover personal-portrait"
                  />
                </div>
                <div className="hero-caption">
                  <span className="badge hero-profession">
                    <NotebookText size={16} />
                    Software Engineer · AI & Enterprise Systems
                  </span>
                  <p>
                    I build practical software across AI, enterprise systems, and
                    quantitative finance research.
                  </p>
                  <h1>Shivain Gupta</h1>
                </div>
              </motion.article>
            </motion.div>
          </motion.div>
        </motion.div>
        <WorksStrip
          progress={reveal}
          sidesVisible={sidesVisible}
          controlsVisible={controlsVisible}
        />
        <motion.button
          type="button"
          className="scroll-link hero-scroll"
          style={reduced ? undefined : { opacity: scrollOpacity }}
          onClick={() => {
            const top =
              (ref.current?.getBoundingClientRect().top ?? 0) + window.scrollY;
            window.scrollTo({
              top:
                top + window.innerHeight * (window.innerWidth < 1200 ? 1 : 2),
              behavior: reduced ? "instant" : "smooth",
            });
          }}
        >
          Scroll for more <ArrowDown size={15} />
        </motion.button>
      </div>
    </section>
    </>
  );
}
