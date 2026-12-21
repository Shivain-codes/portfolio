"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "framer-motion";
import { processSteps } from "@/lib/data";
import { SectionHeading } from "./section-heading";
import "./process.css";

function ConversationImage({
  index,
  expanded = false,
}: {
  index: number;
  expanded?: boolean;
}) {
  const conversation = processSteps[index].conversation;
  const crop = conversation.screenshotCrop;
  const source = conversation.screenshotSize;
  return (
    <span
      className="conversation-crop"
      style={{
        aspectRatio: `${crop.width} / ${crop.height}`,
        width: "100%",
      }}
    >
      <Image
        src={conversation.screenshot}
        alt={`LinkedIn post and conversation: ${conversation.context}`}
        width={source.width}
        height={source.height}
        sizes={expanded ? "(max-width: 809px) 260vw, 2100px" : "(max-width: 809px) 260vw, 1600px"}
        style={{
          width: `${source.width / crop.width * 100}%`,
          height: "auto",
          left: `${-crop.left / crop.width * 100}%`,
          top: `${-crop.top / crop.height * 100}%`,
        }}
      />
    </span>
  );
}

function ProcessCard({ index, cardRef }: { index: number; cardRef: (element: HTMLElement | null) => void }) {
  const screenshotDialog = useRef<HTMLDialogElement>(null);
  const [screenshotOpen, setScreenshotOpen] = useState(false);
  useEffect(() => {
    if (!screenshotOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [screenshotOpen]);
  const openScreenshot = () => {
    screenshotDialog.current?.showModal();
    setScreenshotOpen(true);
  };
  const s = processSteps[index];
  return (
    <>
      <article
        ref={cardRef}
        id={`process-card-${index}`}
        className="process-card"
        aria-labelledby={`process-heading-${index}`}
      >
        <button
          type="button"
          className="process-screenshot"
          onClick={openScreenshot}
          aria-haspopup="dialog"
          aria-label={`Open the full ${s.title.toLowerCase()} conversation screenshot`}
        >
          <ConversationImage index={index} />
          <span className="screenshot-caption">View full screenshot ↗</span>
        </button>
        <div className="process-detail">
          <div className="process-meta">
            <span>/{s.number}</span>
            <span className="badge">{s.title}</span>
          </div>
          <div className="process-intro">
            <h3 id={`process-heading-${index}`}>{s.heading}</h3>
            <p>{s.description}</p>
          </div>
        <figure className="process-conversation">
          <div className="conversation-source">
            <span className="conversation-linkedin" aria-hidden="true">in</span>
            <span>LinkedIn conversation</span>
          </div>
          <div className="conversation-excerpt">
            <p className="conversation-context">{s.conversation.context}</p>
            <blockquote>“{s.conversation.quote}”</blockquote>
          </div>
          <figcaption>
            <strong>{s.conversation.speaker}</strong>
            <span>{s.conversation.attribution}</span>
          </figcaption>
          <button
            type="button"
            className="conversation-evidence"
            onClick={openScreenshot}
            aria-haspopup="dialog"
            aria-label={`View ${s.conversation.speaker}'s conversation screenshot`}
          >
            View screenshot
          </button>
        </figure>
        </div>
      </article>
      <dialog
        ref={screenshotDialog}
        className="conversation-dialog"
        aria-labelledby={`conversation-title-${index}`}
        data-lenis-prevent
        onClose={() => setScreenshotOpen(false)}
      >
        <div className="conversation-dialog-header">
          <h3 id={`conversation-title-${index}`}>{s.conversation.context}</h3>
          <button type="button" onClick={() => screenshotDialog.current?.close()} autoFocus>
            Close
          </button>
        </div>
        <div className="conversation-dialog-image">
          {screenshotOpen && <ConversationImage index={index} expanded />}
        </div>
      </dialog>
    </>
  );
}
export function Process() {
  const [active, setActive] = useState(0);
  const refs = useRef<Array<HTMLElement | null>>([]);
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();
  const update = () => {
    let current = 0;
    refs.current.forEach((el, i) => {
      if (el && el.getBoundingClientRect().top < innerHeight * 0.55)
        current = i;
    });
    setActive(current);
  };
  useMotionValueEvent(scrollY, "change", update);
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return (
    <section id="process" className="section shell process-section">
      <SectionHeading
        title="How I approach a problem."
        subtitle="Questions, conversations, and hands-on learning shape how I move from an idea to useful software."
      />
      <div className="process-grid">
        <nav className="process-nav" aria-label="Problem-solving process">
          {processSteps.map((s, i) => (
            <button
              key={s.number}
              aria-current={active === i ? "step" : undefined}
              onClick={() =>
                refs.current[i]?.scrollIntoView({
                  block: "start",
                  behavior: reduced ? "instant" : "smooth",
                })
              }
            >
              <span>{s.number}</span>
              {s.title}
            </button>
          ))}
        </nav>
        <div className="process-cards">
          {processSteps.map((s, i) => (
            <ProcessCard key={s.number} index={i} cardRef={(el) => { refs.current[i] = el; }} />
          ))}
        </div>
      </div>
    </section>
  );
}
