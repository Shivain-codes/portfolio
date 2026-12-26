"use client";
import { type FormEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SquarePen } from "lucide-react";
import "./contact.css";
export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [phone, setPhone] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [statusText, setStatusText] = useState("");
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
  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    setStatus("sending");
    setStatusText("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      form.reset();
      setStatus("sent");
      setStatusText("Thanks! Your message was sent. I'll get back to you soon.");
    } catch (error) {
      setStatus("error");
      setStatusText(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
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
            <p>Curious about one of my projects? I’d love to hear your questions, feedback, or ideas for what I could explore next.</p>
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
              <a href="mailto:shivaingupta999@gmail.com" className="button button-white">
                <SquarePen size={20} aria-hidden="true" /> Email me directly
              </a>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={sendMessage}>
          <label>Name<input name="name" autoComplete="name" placeholder="Your name" required /></label>
          <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
          <label>School or organization (optional)
            <input name="School or organization" autoComplete="organization" placeholder="Where you study or work" />
          </label>
          <label>Your role (optional)
            <select name="Role" defaultValue="">
              <option value="">Choose a role</option>
              <option>Student</option>
              <option>Engineer</option>
              <option>Researcher or educator</option>
              <option>Community organizer</option>
              <option>Recruiter</option>
              <option>Other</option>
            </select>
          </label>
          <label className="wide">Reason for reaching out
            <select name="reason" defaultValue="Say hello">
              <option>Say hello</option>
              <option>Ask about a project</option>
              <option>Share feedback</option>
              <option>Discuss research</option>
              <option>Explore a collaboration</option>
              <option>Share an internship opportunity</option>
              <option>Invite me to a community event</option>
            </select>
          </label>
          <label>Area of interest (optional)
            <select name="Area of interest" defaultValue="">
              <option value="">Choose an area</option>
              <option>Software engineering</option>
              <option>AI and machine learning</option>
              <option>Quantitative research</option>
              <option>Open source</option>
            </select>
          </label>
          <label>Project or topic (optional)
            <input name="Project or topic" placeholder="e.g. Sola or quantitative research" />
          </label>
          <label className="wide">Your message
            <textarea name="message" placeholder="What would you like to talk about?" required />
          </label>
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }}
          />
          <button className="button" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
          <p className="form-status" data-state={status} role="status" aria-live="polite">{statusText}</p>
        </form>
      </motion.div>
      </motion.div>
    </section>
  );
}
