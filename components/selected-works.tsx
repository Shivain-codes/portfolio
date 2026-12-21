"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { projects } from "@/lib/data";
import { Reveal } from "./reveal";
import { SectionHeading } from "./section-heading";

const filters = [
  "All",
  "AI Product",
  "Web App",
  "Enterprise",
  "Research",
  "Leadership",
  "Education",
];

export function SelectedWorks() {
  const [filter, setFilter] = useState("All");
  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter((project) => project.category === filter);

  return (
    <section id="works" className="bg-paper py-24 sm:py-32">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10">
        <SectionHeading
          title="Selected Work."
          subtitle="Projects and research across AI, enterprise systems, creative technology, and quantitative finance."
        />

        <Reveal className="mt-10" delay={0.1}>
          <div className="flex flex-wrap gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-colors ${
                  filter === item
                    ? "bg-[#0B0B0B] text-white"
                    : "bg-white text-[#54544F] hover:bg-[#E9E9E5]"
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </Reveal>

        <motion.div layout className="mt-10 grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                layout
                key={project.title}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="group overflow-hidden rounded-[30px] bg-white p-3 shadow-[0_1px_0_rgba(0,0,0,0.03)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-[#E8E8E4]">
                  <Image
                    src={project.image}
                    alt={project.label}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                  />
                </div>
                <div className="px-3 pb-5 pt-6 sm:px-5">
                  <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#888882]">
                    {project.label}
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">
                    {project.title}
                  </h3>
                  <p className="mt-3 max-w-xl text-base leading-7 text-[#676762]">
                    {project.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        <Reveal className="mt-12 text-center" delay={0.08}>
          <button
            type="button"
            onClick={() => setFilter("All")}
            className="rounded-full bg-[#0B0B0B] px-7 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#2C2C29]"
          >
            View all projects
          </button>
        </Reveal>
      </div>
    </section>
  );
}
