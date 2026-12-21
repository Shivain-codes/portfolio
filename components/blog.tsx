import { Reveal } from "./reveal";
import Image from "next/image";
import Link from "next/link";
import { NotebookText } from "lucide-react";
import { posts } from "@/lib/data";
import { SectionHeading } from "./section-heading";
export function BlogCards({
  items = posts.slice(0, 4),
  listing = false,
}: {
  items?: typeof posts;
  listing?: boolean;
}) {
  return (
    <div className={listing ? "blog-grid listing" : "blog-grid"}>
      {items.map((p) => (
        <Reveal
          key={p.title}
          className={p.imageVariant === "conversation" ? "blog-card blog-card--conversation" : "blog-card"}
        >
          <Link href={`/blog/${p.slug}`}>
            <Image
              src={p.image}
              alt=""
              fill
              sizes="(max-width:700px) 90vw, 60vw"
              className="cover"
            />
            <div className="image-shade" />
            <span className="badge">
              <NotebookText size={16} />
              {p.category}
            </span>
            <div className="blog-copy">
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function Blog() {
  return (
    <section id="blog" className="section shell">
      <div className="offset-heading">
        <SectionHeading
          title="Thoughts on building and learning."
          subtitle="Notes on software, AI, research, and the people who help along the way."
        />
      </div>
      <BlogCards />
    </section>
  );
}
