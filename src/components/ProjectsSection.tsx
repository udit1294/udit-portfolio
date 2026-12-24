"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers3 } from "lucide-react";
import {
  PORTFOLIO_CONFIG,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/portfolio";
import { ProjectModal } from "./ProjectModal";
import { ProjectVisual } from "./ProjectVisuals";

type FilterOption = "All" | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  "All",
  "Enterprise AI Systems",
  "Full-Stack AI",
];

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const allProjects: ProjectItem[] = PORTFOLIO_CONFIG.projects;
  const visibleProjects =
    activeFilter === "All"
      ? allProjects
      : allProjects.filter((project) => project.category === activeFilter);

  return (
    <section
      id="projects"
      className="bg-[#0E0E10] text-[#FBF9F5] py-24 sm:py-32 px-6 sm:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E26336]">
              03 / SELECTED PROJECTS
            </p>
            <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.06] tracking-[-0.015em] text-[#FBF9F5]">
              Things I&apos;ve built
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/10 bg-[#161619] p-1.5 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((option) => {
              const isSelected = activeFilter === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336] ${
                    isSelected
                      ? "text-[#FBF9F5]"
                      : "text-[#A1A1AA] hover:text-[#FBF9F5]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                      className="absolute inset-0 rounded-full bg-[#26262A] border border-white/12"
                    />
                  )}
                  <span className="relative z-10">{option}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Cards Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {visibleProjects.map((project, index) => {
            const isFeaturedWide =
              (activeFilter === "All" && index === 0) ||
              visibleProjects.length === 1;
            const isHovered = hoveredId === project.id;

            return (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onMouseEnter={() => setHoveredId(project.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedProject(project)}
                className={`group cursor-pointer rounded-2xl border border-white/10 bg-[#161619] p-6 sm:p-7 transition-all duration-300 hover:border-[#E26336]/50 hover:bg-[#18181C] hover:-translate-y-1 flex flex-col justify-between ${
                  isFeaturedWide
                    ? "md:col-span-2 grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-7 items-center"
                    : "gap-6"
                }`}
              >
                <div className={isFeaturedWide ? "lg:order-2 w-full" : "w-full"}>
                  <ProjectVisual type={project.visualType} hovered={isHovered} />
                </div>

                <div
                  className={`flex flex-col justify-between h-full ${
                    isFeaturedWide ? "lg:order-1" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#E26336]">
                        {project.badge}
                      </span>
                    </div>

                    <h3 className="mt-2.5 font-serif text-2xl sm:text-3xl text-[#FBF9F5] group-hover:text-[#F2B495] transition-colors leading-tight">
                      {project.title}
                    </h3>

                    <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[#A1A1AA]">
                      {project.summary}
                    </p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="inline-flex items-center rounded-md border border-[#26262A] bg-[#0E0E10] px-2.5 py-1 font-mono text-[11px] tracking-[0.04em] text-[#D4D4D8]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-6 pt-5 border-t border-white/8 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedProject(project);
                      }}
                      className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#FBF9F5]/85 hover:text-[#E26336] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336] rounded-sm"
                    >
                      <Layers3 className="w-3.5 h-3.5 text-[#E26336]" />
                      <span>Architecture Details</span>
                    </button>

                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#E26336]/45 bg-[#E26336]/12 hover:bg-[#E26336] px-4 py-1.5 text-xs font-medium text-[#FBF9F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
