import Image from "next/image";
import Link from "next/link";
import { Linkedin, Github } from "./social-icons";
import { TiltReveal } from "./scroll-reveal";
import { WordReveal } from "./reveal";
import { ClientMarquee } from "./client-marquee";
export function Manifesto() {
  return (
    <section id="about" className="about-section shell">
      <WordReveal
        text="I'm a computer science student who turns curiosity into software, from AI and enterprise systems to quantitative finance research."
        className="manifesto"
      />
      <div className="about-panel">
        <TiltReveal>
          <article className="profile-card">
            <div className="profile-photo">
              <Image
                src="/images/shivain-gupta-full.webp"
                alt="Shivain Gupta"
                fill
                sizes="(max-width:700px) 80vw, 370px"
                className="cover personal-portrait"
              />
            </div>
            <div className="profile-info">
              <h3>Shivain Gupta</h3>
              <p>Software Engineer · CS Student · Builder</p>
              <div className="socials">
                <a
                  href="https://github.com/Shivain-codes"
                  aria-label="GitHub"
                >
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
              </div>
            </div>
          </article>
        </TiltReveal>
        <div className="about-copy">
          <WordReveal
            text="I care about efficient, reliable software that starts with a real problem and creates practical impact."
            className="about-statement"
          />
          <Link className="button button-dark" href="/about">
            More about me
          </Link>
          <ClientMarquee />
        </div>
      </div>
    </section>
  );
}
