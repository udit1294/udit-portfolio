"use client";

import { PORTFOLIO_CONFIG } from "@/data/portfolio";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0E0E10] text-[#71717A] border-t border-white/10 py-8 px-6 sm:px-10 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em]">
          <span className="text-[#FBF9F5]">
            {PORTFOLIO_CONFIG.person.name}
          </span>
          <span className="w-1 h-1 rounded-full bg-[#E26336]" />
          <span>{PORTFOLIO_CONFIG.person.location}</span>
          <span className="hidden sm:inline">·</span>
          <span className="hidden sm:inline">AI Engineering Portfolio</span>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA] hover:text-[#E26336] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336] rounded-sm"
        >
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
