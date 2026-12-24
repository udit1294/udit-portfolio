"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, X } from "lucide-react";
import type { ProjectItem } from "@/data/portfolio";
import { ProjectVisual } from "./ProjectVisuals";

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-over Panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 340, damping: 34 }}
            className="relative z-10 w-full max-w-2xl h-full overflow-y-auto bg-[#121215] text-[#FBF9F5] border-l border-[#26262A] p-6 sm:p-10 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-white/10">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E26336]">
                  {project.badge}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-2 font-serif text-3xl sm:text-4xl leading-tight text-[#FBF9F5]"
                >
                  {project.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close architecture details"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] text-[#FBF9F5]/80 hover:text-white hover:border-[#E26336] transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-6 space-y-8">
              <ProjectVisual type={project.visualType} hovered />

              {/* Architecture Overview */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Architecture Overview
                </h4>
                <p className="mt-3 text-[15px] sm:text-base leading-[1.75] text-[#D4D4D8]">
                  {project.architectureOverview}
                </p>
              </div>

              {/* Pipeline Stages */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Pipeline Flow
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {project.pipelineStages.map((stage, idx) => (
                    <li
                      key={stage}
                      className="flex items-start gap-3 rounded-xl border border-white/8 bg-[#18181B] px-4 py-3"
                    >
                      <span className="font-mono text-xs text-[#E26336] pt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span className="text-sm text-[#FBF9F5]/90 leading-snug">
                        {stage}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Key Engineering Challenges */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Key Engineering Challenges Solved
                </h4>
                <ul className="mt-3 space-y-3">
                  {project.engineeringChallenges.map((challenge) => (
                    <li
                      key={challenge}
                      className="flex items-start gap-3 text-sm sm:text-[15px] leading-[1.65] text-[#D4D4D8]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#E26336] shrink-0 mt-1" />
                      <span>{challenge}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
                  Tech Stack
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center rounded-md border border-[#26262A] bg-[#18181B] px-3 py-1.5 font-mono text-[11px] tracking-[0.06em] text-[#FBF9F5]/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Footer Actions */}
              {project.liveDemoUrl && (
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <span className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#71717A]">
                    Deployed Application
                  </span>
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#E26336] hover:bg-[#EB744A] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] transition-colors"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
