"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { projects, posts } from "@/lib/data";
import { Reveal } from "./reveal";
import { BlogCards } from "./blog";
export function ProjectCards({
  items = projects,
}: {
  items?: typeof projects;
}) {
  return (
    <div className="projects-grid">
      {items.map((p) => (
        <Reveal key={p.slug}>
          <Link href={`/work/${p.slug}`} className="project-tile">
            <div className="project-tile-image">
              <Image
                src={p.image}
                alt={p.label}
                style={p.slug === "ryvo" ? { objectPosition: "center top" } : undefined}
                fill
                sizes="(max-width:767px) 90vw, 45vw"
                className="cover"
              />
              <div className="project-hover">{p.description}</div>
            </div>
            <div className="project-tile-meta">
              <h3>{p.title}</h3>
              <p>
                {p.category} &nbsp; {p.year}
              </p>
            </div>
          </Link>
        </Reveal>
      ))}
    </div>
  );
}
export function Catalog({ kind }: { kind: "work" | "blog" }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const isWork = kind === "work";
  const categories = isWork
    ? ["All", "AI Product", "Web App", "Enterprise", "Research", "Leadership", "Education"]
    : ["All", "Community", "Projects", "Open Source", "Cloud", "AI & Writing"];
  const filteredProjects = projects.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const filteredPosts = posts.filter(
    (p) =>
      (category === "All" || p.category === category) &&
      p.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      <div className="catalog-tools">
        <input
          aria-label={isWork ? "Search projects" : "Search articles"}
          placeholder={isWork ? "Search by name…" : "Search by title…"}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          aria-label={isWork ? "Project type" : "Article category"}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {categories.map((c) => (
            <option key={c} value={c}>
              {c === "All" && isWork ? "All Type" : c}
            </option>
          ))}
        </select>
      </div>
      {isWork ? (
        <ProjectCards items={filteredProjects} />
      ) : (
        <BlogCards items={filteredPosts} listing />
      )}
      {(isWork ? filteredProjects : filteredPosts).length === 0 && (
        <div className="empty-state" role="status">
          No {isWork ? "projects" : "articles"} match your search.{" "}
          <button
            onClick={() => {
              setQuery("");
              setCategory("All");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
    </>
  );
}
