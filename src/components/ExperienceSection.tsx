"use client";

import { motion } from "framer-motion";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="bg-[#EFECE4] text-[#18181B] py-24 sm:py-32 px-6 sm:px-10 lg:px-12 border-t border-[#18181B]/8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E26336]">
            02 / EXPERIENCE
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.015em] text-[#18181B]">
            Where I&apos;ve worked
          </h2>
        </motion.div>

        <div className="mt-14 divide-y divide-[#18181B]/12 border-y border-[#18181B]/12">
          {PORTFOLIO_CONFIG.experience.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-10"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-[11px] sm:text-xs uppercase tracking-[0.16em] text-[#52525B] md:pt-1.5">
                  {item.period}
                </p>
              </div>

              <div className="md:col-span-9">
                <h3 className="font-serif text-2xl sm:text-3xl text-[#18181B] leading-tight">
                  {item.role}
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#E26336]">
                  {item.organization}
                </p>
                <p className="mt-4 text-[15px] sm:text-[16px] leading-[1.76] text-[#52525B] max-w-3xl">
                  {item.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="inline-flex items-center rounded-md border border-[#D6D2C7] bg-[#F6F3EC] px-2.5 py-1 font-mono text-[11px] tracking-[0.06em] text-[#3F3F46]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
