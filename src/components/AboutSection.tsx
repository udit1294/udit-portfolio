"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

interface AboutSectionProps {
  hasPortrait: boolean;
}

export function AboutSection({ hasPortrait }: AboutSectionProps) {
  const [imageError, setImageError] = useState(false);
  const showPortrait = hasPortrait && !imageError;

  return (
    <section
      id="about"
      className="bg-[#F6F3EC] text-[#18181B] py-24 sm:py-32 px-6 sm:px-10 lg:px-12"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E26336]">
            {PORTFOLIO_CONFIG.about.eyebrow}
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.015em] max-w-4xl text-[#18181B]">
            {PORTFOLIO_CONFIG.about.headlineBefore}
            <em className="italic text-[#E26336]">
              {PORTFOLIO_CONFIG.about.headlineHighlight}
            </em>
            {PORTFOLIO_CONFIG.about.headlineAfter}
          </h2>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left (~40%): Portrait + Academic Badge */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl overflow-hidden border border-[#18181B]/10 bg-[#EAE4D7] shadow-[0_24px_60px_-24px_rgba(40,25,15,0.22)]">
              {showPortrait ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={PORTFOLIO_CONFIG.media.portraitPath}
                  alt={`${PORTFOLIO_CONFIG.person.name} — ${PORTFOLIO_CONFIG.person.title}`}
                  onError={() => setImageError(true)}
                  className="w-full aspect-[4/5] object-cover"
                />
              ) : (
                <div className="relative w-full aspect-[4/5] flex flex-col items-center justify-center bg-[radial-gradient(circle_at_30%_20%,#F4EFE4_0%,#E6DED0_55%,#DDD3C2_100%)] p-8 text-center">
                  {/* Fine editorial frame */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-5 rounded-xl border border-[#7E4327]/15 pointer-events-none"
                  />
                  <div className="w-24 h-24 rounded-full border border-[#7E4327]/25 bg-[#FBF9F5]/80 flex items-center justify-center shadow-sm">
                    <span className="font-serif italic text-4xl text-[#7E4327]">
                      {PORTFOLIO_CONFIG.person.monogram}
                    </span>
                  </div>
                  <p className="mt-5 font-serif text-2xl text-[#18181B]">
                    {PORTFOLIO_CONFIG.person.name}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#52525B]">
                    {PORTFOLIO_CONFIG.person.location}
                  </p>
                  <p className="mt-6 font-mono text-[10px] tracking-[0.08em] text-[#7E4327]/75 bg-[#FBF9F5]/70 px-3 py-1 rounded-full border border-[#7E4327]/15">
                    Add portrait at public/images/udit-portrait.jpg
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 flex items-start gap-3 rounded-xl border border-[#D6D2C7] bg-[#EFECE4]/75 px-4 py-3.5">
              <GraduationCap className="w-4 h-4 text-[#E26336] shrink-0 mt-0.5" />
              <p className="text-xs sm:text-[13px] leading-snug font-medium text-[#27272A]">
                {PORTFOLIO_CONFIG.person.academicBadge}
              </p>
            </div>
          </motion.div>

          {/* Right (~60%): Bio + Skill Pills */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.7,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="space-y-6 text-[#3F3F46] text-base sm:text-[17px] leading-[1.78]">
              {PORTFOLIO_CONFIG.about.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-[#18181B]/12 space-y-6">
              {PORTFOLIO_CONFIG.skillGroups.map((group) => (
                <div key={group.category}>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#52525B] mb-3">
                    {group.category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-full border border-[#D6D2C7] bg-[#FBF9F5]/75 px-3.5 py-1.5 text-[13px] font-medium text-[#18181B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#E26336] hover:text-[#7E4327]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
