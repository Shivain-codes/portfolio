import {
  RotatingRole,
  ExperienceReveal,
  AnimatedStat,
} from "@/components/about-motion";
import { Reveal } from "@/components/reveal";
import Image from "next/image";
import Link from "next/link";
import { Contact } from "@/components/contact";
import { ClientMarquee } from "@/components/client-marquee";
import { SectionHeading } from "@/components/section-heading";
import "./about.css";

const experiences = [
  {
    role: "Quantitative Research",
    organization: "Faculty-guided research · 2026",
    description:
      "Investigating limit order books, Markov chains, intraday price dynamics, and execution optimization while building simulations and evaluation frameworks in C++ and Python.",
  },
  {
    role: "Campus Ambassador",
    organization: "Google · Internship · Apr 2026 - Nov 2026",
    description:
      "Connected students with opportunities, events, and resources as a campus representative for Google.",
  },
  {
    role: "AI/ML Intern",
    organization: "Elevate Labs · Internship · Jun 2025 - Aug 2025",
    description:
      "Built Python and computer-vision applications, including a real-time facemask detection pipeline and ML workflows with scikit-learn and OpenCV.",
  },
  {
    role: "Core Team Member",
    organization: "AWS Student Builder Group · 2026",
    description:
      "Driving developer engagement and technical initiatives that help students learn cloud and AI by building and sharing their work.",
  },
  {
    role: "Independent Builder",
    organization: "Sola · RYVO · Forge Apps · 2025 - 2026",
    description:
      "Turning questions into working software across climate tech, creative technology, enterprise automation, and quantitative research.",
  },
];

const communities = [
  {
    logo: "/images/communities/atlassian.svg",
    name: "Atlassian · Forge & JSM",
    description: "Four SaaS apps across Jira, Confluence, and Jira Service Management.",
  },
  {
    logo: "/images/communities/googlecloud.svg",
    name: "Google · Cloud & AI",
    description: "Cloud foundations, generative AI, and a campus ambassador internship.",
  },
  {
    logo: "/images/communities/amazonwebservices.svg",
    name: "AWS · Student Builders",
    description: "Core team member helping students learn, build, and share.",
  },
  {
    logo: "/images/communities/harvard.svg",
    name: "Harvard · CS50",
    description: "Computer science foundations and Sola, my final project.",
  },
  {
    logo: "/images/communities/cisco.svg",
    name: "Cisco · Python",
    description: "Python fundamentals and continued practice through projects.",
  },
  {
    logo: "/images/communities/github.svg",
    name: "GitHub · Open Source",
    description: "Learning in public through contributions, experiments, and code.",
  },
];

const beliefs = [
  {
    title: "People before technology",
    body: "A solution matters because of the problem it solves and the people it helps. The technology should serve that purpose, not the other way around.",
  },
  {
    title: "Curiosity with discipline",
    body: "I like difficult questions, but they need structure. Mathematical reasoning, careful experiments, and clear evaluation turn curiosity into something useful.",
  },
  {
    title: "Build to learn",
    body: "Courses create a foundation; projects reveal what I actually understand. Shipping small, real things is how I close the gap between the two.",
  },
  {
    title: "Share the elevator",
    body: "Mentors and communities have shaped my path. I try to pass that forward by writing, contributing, and making time for other people's questions.",
  },
];

const questions = [
  {
    question: "What are you focused on right now?",
    answer:
      "I'm a second-year Computer Science student working across software engineering, machine learning, quantitative research, and Atlassian Forge, with an active role in the AWS Student Builder Group.",
  },
  {
    question: "What opportunities are you open to?",
    answer:
      "Research collaborations, engineering opportunities, and meaningful technical conversations. I'm based in Gurugram and open to on-site, hybrid, and remote work.",
  },
  {
    question: "What do you build with?",
    answer:
      "C++ and Python for software and simulations, OpenCV and scikit-learn for ML, and Atlassian Forge for Jira, Confluence, and JSM applications.",
  },
  {
    question: "What have you built?",
    answer:
      "Sola, a heat-safety copilot; RYVO, an adaptive running music experience; and four Atlassian Forge apps for workflow automation and intelligent assistance.",
  },
  {
    question: "Why do you write and contribute?",
    answer:
      "Explaining an idea is one of the best ways to test whether I understand it. Writing, open source, and community work also make learning a shared process.",
  },
];

export const metadata = { title: "About" };

export default function About() {
  return (
    <main className="about-page">
      <section className="shell about-hero">
        <div className="about-hero-intro">
          <h1>
            <span>Hello, I am</span>
            <br />
            Shivain Gupta,
            <br />
            <RotatingRole />
          </h1>
          <p>
            I&apos;m a second-year Computer Science student focused on software
            engineering, machine learning, and quantitative research.
          </p>
          <Link className="button button-dark" href="#contact">
            Let&apos;s connect
          </Link>
          <ClientMarquee />
        </div>
        <div className="about-hero-images">
          <div>
            <Image
              src="/images/shivain-gupta-full.webp"
              alt="Shivain Gupta"
              fill
              preload
              sizes="40vw"
              className="cover personal-portrait"
            />
          </div>
          <div>
            <Image
              src="/images/about-pink-collage.webp"
              alt="Shivain and two women in a pink portrait collage" style={{ objectFit: "contain", backgroundColor: "#f1cff2" }}
              fill
              sizes="25vw"
              className="cover"
            />
          </div>
        </div>
      </section>
      <section className="section about-story">
        <div className="shell about-story-inner">
          <div className="about-story-heading">
            <SectionHeading
              title="Curious by default. Practical by design."
              subtitle="A look at how I learn, build, and turn questions into working software."
            />
          </div>
        <div className="about-block about-story-statement">
          <p>Shivain Gupta</p>
          <h3 className="about-statement">
            Good software starts with a real problem, clear thinking, and the
            discipline to make it reliable.
          </h3>
        </div>
        <Image
          src="/images/about-blue-banner.webp"
          alt="Shivain Gupta smiling on a pale blue dotted background"
          width={2508}
          height={1254}
          className="about-story-portrait"
        />
        <div className="about-block about-story-copy">
          <p>
            I&apos;m driven by intellectual curiosity, mathematical reasoning,
            and a passion for building efficient, reliable software. My current
            work spans quantitative research, AI and machine learning,
            enterprise technology, and student developer communities.
          </p>
          <p>
            I like the point where a difficult question becomes a working
            system: researching limit order books, training a computer-vision
            model, building a Forge app, or turning a conversation into a
            project like RYVO.
          </p>
        </div>
        </div>
      </section>
      <section className="section shell about-experience">
        <div className="about-experience-layout">
          <div className="about-experience-intro">
            <div className="about-experience-heading">
            <SectionHeading
              title="My journey so far."
              subtitle="From campus leadership and internships to research, certifications, and independent projects."
            />
            <a
              className="button button-dark"
              href="https://www.linkedin.com/in/shivain-gupta-827772346/"
              target="_blank"
              rel="noreferrer"
            >
              View LinkedIn
            </a>
            </div>
            <div className="about-workflow">
            <h3>What I use in my workflow</h3>
            <p>
              C++ · Python · Atlassian Forge · Jira · Confluence · JSM · OpenCV
              · scikit-learn
            </p>
            </div>
          </div>
          <div className="about-experience-list">
            {experiences.map((experience) => (
              <ExperienceReveal key={experience.role}>
                <article className="experience-row">
                  <h3>{experience.role}</h3>
                  <small>{experience.organization}</small>
                  <p>{experience.description}</p>
                </article>
              </ExperienceReveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section about-clients">
        <div className="shell about-clients-inner">
        <div className="about-clients-heading">
        <SectionHeading
          title="Tools & communities."
          subtitle="The platforms, programs, and communities that shape my work."
          dark
        />
        </div>
        <div className="client-grid">
          {communities.map((community) => (
            <article key={community.name} data-community={community.logo.split("/").pop()?.split(".")[0]}>
              <Image
                src={community.logo}
                alt=""
                width={80}
                height={80}
              />
              <span>{community.name}</span>
              <p>{community.description}</p>
            </article>
          ))}
        </div>
        <div className="stats-grid">
          <AnimatedStat start={0} end={4} label="Atlassian Forge apps" />
          <AnimatedStat start={0} end={2} label="Internships" />
          <AnimatedStat start={0} end={8} label="Courses & credentials" />
          <AnimatedStat start={0} end={1} label="Research focus" />
        </div>
        </div>
      </section>
      <section className="section shell about-values">
        <SectionHeading
          title="What guides my work."
          subtitle="Principles I try to bring to research, software, and collaboration."
        />
        <div className="beliefs">
          {beliefs.map((belief, index) => (
            <Reveal key={belief.title} className="belief-card">
              <div className="belief-title">
              <span>/0{index + 1}</span>
              <h3>{belief.title}</h3>
              </div>
              <p>{belief.body}</p>
            </Reveal>
          ))}
        </div>
        <div className="detail-gallery">
          {[
            { src: "/images/about-pink-collage.webp", alt: "Shivain and two women in a pink portrait collage" },
            { src: "/images/about-yellow-portrait.webp", alt: "Shivain smiling beside a speech bubble on a yellow background" },
          ].map(({ src, alt }) => (
            <div key={src}>
              <Image
                src={src}
                alt={alt}
                fill
                sizes="45vw"
                className="cover"
              />
            </div>
          ))}
        </div>
      </section>
      <section className="section shell about-faq">
        <SectionHeading
          title="Quick answers to common questions."
          subtitle="A few useful details about my work, interests, and what I'm open to."
          align="center"
        />
        <div className="faq">
          {questions.map((item, index) => (
            <details key={item.question} open={index === 0} name="about-faq">
              <summary>{item.question}</summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <Contact />
    </main>
  );
}
