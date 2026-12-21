"use client";
import { useState, FormEvent } from "react";
import { Reveal, HeadingReveal } from "./reveal";
import { RollingText } from "./rolling-text";
import Link from "next/link";
import { Linkedin, Github } from "./social-icons";
export function Footer() {
  const [submitted, setSubmitted] = useState(false);
  function subscribe(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }
  return (
    <footer className="site-footer">
      <div className="shell">
        <Reveal className="footer-top">
          <div className="newsletter">
            <HeadingReveal text="Keep you in the loop." />
            <p>Get the latest news, insights directly to your inbox.</p>
            <form onSubmit={subscribe}>
              <label className="sr-only" htmlFor="newsletter-email">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="name@email.com"
              />
              <button className="button button-dark">Subscribe</button>
            </form>
            <p role="status" className="form-status">
              {submitted ? "Demo only — no subscription was sent." : ""}
            </p>
          </div>
          <div className="footer-links">
            <div>
              <p>Main</p>
              <Link href="/">
                <RollingText text="Home" />
              </Link>
              <Link href="/work">
                <RollingText text="Works" />
              </Link>
              <Link href="/#service">
                <RollingText text="Services" />
              </Link>
              <Link href="/#pricing">
                <RollingText text="Collaborate" />
              </Link>
            </div>
            <div>
              <p>Links</p>
              <Link href="/about">
                <RollingText text="About" />
              </Link>
              <Link href="/blog">
                <RollingText text="Blog" />
              </Link>
              <Link href="/#contact">
                <RollingText text="Contact" />
              </Link>
            </div>
          </div>
        </Reveal>
        <Reveal className="footer-bottom">
          <div>
            <span>Email</span>
            <a href="mailto:shivaingupta999@icloud.com">shivaingupta999@icloud.com</a>
          </div>
          <div className="socials">
            <a href="https://github.com/Shivain-codes" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/shivain-gupta-827772346/"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href="https://g.dev/shiviverse" aria-label="Google Developer">
              G
            </a>
            <a
              href="https://dev.to/shivain_gupta_e9052a6a259"
              aria-label="DEV Community"
            >
              DEV
            </a>
          </div>
        </Reveal>
      </div>
      <p className="footer-name" aria-hidden="true">
        Shivain Gupta
      </p>
    </footer>
  );
}
