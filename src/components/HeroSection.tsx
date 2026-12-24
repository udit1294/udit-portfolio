"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { AvatarStage } from "./AvatarStage";

interface HeroSectionProps {
  hasAvatarVideo: boolean;
  hasAvatarPoster: boolean;
}

export function HeroSection({
  hasAvatarVideo,
  hasAvatarPoster,
}: HeroSectionProps) {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen hero-terracotta-surface text-[#FBF9F5] overflow-hidden flex flex-col justify-between"
    >
      {/* Subtle editorial grain overlay */}
      <div
        aria-hidden="true"
        className="editorial-grain pointer-events-none absolute inset-0 opacity-[0.045] mix-blend-overlay"
      />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 pt-28 pb-10 flex-1 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_1fr] gap-12 lg:gap-10 items-center">
          {/* Left Column (~55%) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.18em] text-[#F2B495]">
              {PORTFOLIO_CONFIG.person.eyebrow}
            </p>

            <h1 className="mt-4 font-serif text-6xl sm:text-7xl lg:text-[6.25rem] leading-[0.94] tracking-[-0.02em] text-[#FBF9F5]">
              {PORTFOLIO_CONFIG.person.name}
            </h1>

            <p className="mt-5 font-serif text-2xl sm:text-3xl lg:text-[2.45rem] leading-[1.15] text-[#FBF9F5]/95">
              {PORTFOLIO_CONFIG.hero.taglineBefore}
              <em className="italic text-[#F2B495]">
                {PORTFOLIO_CONFIG.hero.taglineHighlight}
              </em>
              {PORTFOLIO_CONFIG.hero.taglineAfter}
            </p>

            <p className="mt-6 text-base sm:text-[17px] leading-[1.7] text-[#FBF9F5]/82 max-w-xl">
              {PORTFOLIO_CONFIG.hero.intro}
            </p>

            {/* Subtle 1px divider + compact uppercase metadata */}
            <div className="mt-8 pt-5 border-t border-[#FBF9F5]/20 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/85">
              <span>{PORTFOLIO_CONFIG.person.location}</span>
              <span
                className="w-1 h-1 rounded-full bg-[#E26336]"
                aria-hidden="true"
              />
              <span>{PORTFOLIO_CONFIG.person.focusArea}</span>
              <span
                className="w-1 h-1 rounded-full bg-[#E26336]"
                aria-hidden="true"
              />
              <span>{PORTFOLIO_CONFIG.person.experienceTenure}</span>
            </div>

            {/* Compact CTA row */}
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("contact");
                }}
                className="inline-flex items-center justify-center rounded-full bg-[#FBF9F5] px-6 py-3 text-sm font-medium text-[#2A160D] shadow-[0_12px_30px_rgba(30,14,6,0.22)] transition-all duration-200 hover:bg-[#F2B495] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B495]"
              >
                Get in Touch
              </a>

              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("projects");
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-[0.16em] text-[#FBF9F5]/90 hover:text-[#F2B495] transition-colors py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B495] rounded-sm"
              >
                <span>View Projects</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column (~45%) — Avatar Stage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <AvatarStage
              hasVideo={hasAvatarVideo}
              hasPoster={hasAvatarPoster}
              videoSrc={PORTFOLIO_CONFIG.media.avatarVideoPath}
              posterSrc={PORTFOLIO_CONFIG.media.avatarPosterPath}
            />
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator */}
      <div className="relative z-10 pb-6 flex justify-center">
        <motion.button
          type="button"
          onClick={() => scrollTo("about")}
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#FBF9F5]/75 hover:text-[#FBF9F5] transition-colors px-3 py-1.5 rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B495]"
        >
          <span>SCROLL</span>
          <ArrowDown className="w-3.5 h-3.5" />
        </motion.button>
      </div>
    </section>
  );
}
