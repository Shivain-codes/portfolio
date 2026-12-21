"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SquarePen } from "lucide-react";
import "./contact.css";
export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [phone, setPhone] = useState(false);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end end"],
  });
  // Folira expands a centered radial mask from 100px to 2.5 times the
  // section dimensions. Measure the stationary section, not its scaled content.
  const maskSize = useTransform(scrollYProgress, (progress) =>
    `${100 + (Math.max(size.width * 2.5, 100) - 100) * progress}px ${100 + (Math.max(size.height * 2.5, 100) - 100) * progress}px`,
  );
  const contentOpacity = useTransform(scrollYProgress, [0, phone ? 0.4 : 0.55], [0, 1]);
  const contentScale = useTransform(scrollYProgress, [0, phone ? 0.4 : 0.55], [0.8, 1]);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const measure = () => setSize({ width: section.offsetWidth, height: section.offsetHeight });
    const observer = new ResizeObserver(measure);
    observer.observe(section);
    measure();
    const query = matchMedia("(max-width: 809.98px)");
    const updatePhone = () => setPhone(query.matches);
    updatePhone();
    query.addEventListener("change", updatePhone);
    return () => {
      observer.disconnect();
      query.removeEventListener("change", updatePhone);
    };
  }, []);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log(
      "Portfolio inquiry:",
      Object.fromEntries(new FormData(e.currentTarget)),
    );
    setSubmitted(true);
  }
  return (
    <section ref={sectionRef} id="contact" className="contact-section contact-reveal">
      <motion.div
        className="contact-surface"
        style={reduced || phone || !size.width ? undefined : {
          maskImage: "radial-gradient(closest-side, black 100%, transparent 100%)",
          WebkitMaskImage: "radial-gradient(closest-side, black 100%, transparent 100%)",
          maskSize,
          WebkitMaskSize: maskSize,
          maskPosition: "center",
          WebkitMaskPosition: "center",
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
        }}
      >
      <motion.div
        className="shell contact-grid"
        style={reduced ? undefined : { opacity: contentOpacity, scale: contentScale }}
      >
        <div className="contact-intro">
          <div className="contact-intro-copy">
          <h2>Get in touch.</h2>
          <p>
            Have a project, research idea, or opportunity in mind? I&apos;d love to
            hear from you.
          </p>
          </div>
          <div className="contact-media">
          <div className="contact-picture">
            <Image
              src="/images/shivain-gupta-full.webp"
              alt="Shivain Gupta"
              fill
              sizes="(max-width:809.98px) 90vw, 32vw"
              className="cover personal-portrait"
            />
          </div>
          <div className="contact-actions">
            <a href="mailto:shivaingupta999@icloud.com" className="button button-white">
              <SquarePen size={20} />
              Send a message
            </a>
          </div>
          </div>
        </div>
        <form onSubmit={submit} className="contact-form">
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              required
              placeholder="Your name"
            />
          </label>
          <label>
            Email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@company.com"
            />
          </label>
          <label>
            Company / Website
            <input
              name="company"
              autoComplete="organization"
              placeholder="Company, product, or URL"
            />
          </label>
          <label>
            Project stage
            <select name="projectStage">
              {[
                "Idea / discovery",
                "MVP / early product",
                "Live product redesign",
                "Design system scale-up",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label className="wide">
            Service needed
            <select name="service">
              {[
                "Software Engineering",
                "AI & Machine Learning",
                "Atlassian Forge",
                "Quantitative Research",
              ].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Budget range
            <select name="budget">
              {["Under $5k", "$5k–$10k", "$10k–$25k", "$25k+"].map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </label>
          <label>
            Timeline
            <select name="timeline">
              {["ASAP", "This month", "Next 1–3 months", "Flexible"].map(
                (x) => (
                  <option key={x}>{x}</option>
                ),
              )}
            </select>
          </label>
          <label className="wide">
            Project notes
            <textarea
              name="notes"
              required
              placeholder="Tell me about the product, audience, goals, and what success should look like."
            />
          </label>
          <button className="button" type="submit">
            Send inquiry
          </button>
          <p role="status" className="form-status">
            {submitted
              ? "Demo only — your inquiry was logged locally, not sent."
              : ""}
          </p>
        </form>
      </motion.div>
      </motion.div>
    </section>
  );
}
