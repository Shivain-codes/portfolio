import Image from "next/image";
import { NotebookText } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts } from "@/lib/data";
import { RichContent } from "@/components/rich-content";
import { BlogCards } from "@/components/blog";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/reveal";
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: posts.find((p) => p.slug === slug)?.title || "Article" };
}
export default async function Article({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = posts.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <main className="page-main shell article-page">
      <header className="article-header">
        <Reveal className="article-back">
          <Link className="back-link" href="/blog">
            ‹ &nbsp; Back to all posts
          </Link>
        </Reveal>
        <div className="article-intro">
          <Reveal className="article-meta">
            <span>{p.date}</span>
            <span aria-hidden="true">·</span>
            <span>{p.readTime}</span>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="page-title">{p.title}</h1>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="page-subtitle">{p.excerpt}</p>
          </Reveal>
        </div>
      </header>
      <div className="detail-hero article-hero">
        <Image
          src={p.image}
          alt={p.imageAlt ?? p.title}
          fill
          preload
          sizes="90vw"
          className="cover"
        />
        <span className="badge article-category"><NotebookText size={16} />{p.category}</span>
      </div>
      <div className="detail-layout">
        <aside className="detail-aside article-aside">
          <div className="article-cta-card">
            <div className="article-author">
              <Image
                src="/images/shivain-gupta-full.webp"
                alt="Shivain Gupta"
                width={56}
                height={56}
                className="personal-portrait"
              />
              <div>
                Shivain Gupta<p>Software Engineer · CS Student</p>
              </div>
            </div>
            <div className="article-cta-content">
              <h3>Have a project or research idea?</h3>
              <p className="article-cta-description">
                I build practical software across AI, enterprise systems, and
                quantitative finance research.
              </p>
              <Link className="button button-dark" href="/#contact">
                Get in touch
              </Link>
            </div>
          </div>
        </aside>
        <div className="article-content">
          {p.sections.map((blocks, i) => (
            <RichContent key={i} blocks={blocks} />
          ))}
          {p.source && (
            <p className="article-source">
              <a
                className="button button-dark"
                href={p.source}
                target="_blank"
                rel="noreferrer"
              >
                Read the original post
              </a>
            </p>
          )}
        </div>
      </div>
      <section className="section article-more-insights">
        <SectionHeading
          title="More insights."
          subtitle="Keep exploring notes on software, AI, research, and the people who help along the way."
        />
        <div className="article-more-grid">
          <BlogCards
            items={posts.filter((x) => x.slug !== slug).slice(0, 2)}
            listing
          />
        </div>
      </section>
    </main>
  );
}
