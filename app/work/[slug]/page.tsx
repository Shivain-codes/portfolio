import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/lib/data";
import { RichContent } from "@/components/rich-content";
import { ProjectCards } from "@/components/catalog";
import { SectionHeading } from "@/components/section-heading";
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return { title: projects.find((p) => p.slug === slug)?.title || "Project" };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const p = projects.find((p) => p.slug === slug);
  if (!p) notFound();
  return (
    <main className="page-main project-page shell">
      <div className="detail-header">
        <Link href="/work" className="back-link">
          ‹ &nbsp; Back to all works
        </Link>
        <div className="detail-intro">
          <h1>{p.title}</h1>
          <h4>{p.description}</h4>
          <p>{p.summary}</p>
        </div>
      </div>
      <div className="detail-hero">
        <Image
          src={p.image}
          style={p.slug === "ryvo" ? { objectPosition: "center top" } : undefined}
          alt={p.label}
          fill
          preload
          sizes="90vw"
          className="cover"
        />
      </div>
      <div className="detail-layout">
        <aside className="detail-aside">
          <dl>
            <div>
              <dt>Year</dt>
              <dd>{p.year}</dd>
            </div>
            <div>
              <dt>Context</dt>
              <dd>{p.client}</dd>
            </div>
            <div>
              <dt>Work type</dt>
              <dd>{p.category}</dd>
            </div>
          </dl>
          <a
            className="button button-dark"
            href={p.link}
            target="_blank"
            rel="noreferrer"
          >
            View project
          </a>
        </aside>
        <div>
          {p.sections.map((blocks, i) => (
            <div key={i}>
              <RichContent blocks={blocks} />
              <div className={(p.slug === "ryvo" || p.slug === "sola") && i === 1 ? "detail-gallery detail-gallery--screenshots" : p.slug === "forge-apps" ? "detail-gallery detail-gallery--workflows" : "detail-gallery"}>
                {p.gallery.slice(i * 2, i * 2 + 2).map((src) => (
                  <div key={src} style={src === "/images/sola/feedback-original.png" ? { backgroundColor: "white" } : undefined}>
                    <Image
                      src={src}
                      alt={`${p.title} project imagery`}
                      fill
                      sizes="45vw"
                      className={src === "/images/sola/linkedin.png" ? "cover cover--felicia-comment" : "cover"}
                      style={src === "/images/sola/feedback-original.png" ? { objectFit: "contain" } : undefined}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <section className="section">
        <SectionHeading
          title="More works."
          subtitle="Keep exploring projects across AI, enterprise systems, research, and community."
        />
        <div style={{ marginTop: 64 }}>
          <ProjectCards
            items={projects.filter((x) => x.slug !== slug).slice(0, 2)}
          />
        </div>
      </section>
    </main>
  );
}
