"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

type SectionId = "hero" | "about" | "experience" | "projects" | "contact";
type SurfaceTheme = "hero" | "light" | "dark";

const NAV_ITEMS: Array<{ id: Exclude<SectionId, "hero">; label: string }> = [
  { id: "about", label: "ABOUT" },
  { id: "experience", label: "EXPERIENCE" },
  { id: "projects", label: "PROJECTS" },
  { id: "contact", label: "CONTACT" },
];

const SECTION_IDS: SectionId[] = [
  "hero",
  "about",
  "experience",
  "projects",
  "contact",
];

function getSurfaceTheme(section: SectionId): SurfaceTheme {
  if (section === "hero") return "hero";
  if (section === "about" || section === "experience") return "light";
  return "dark";
}

export function Navbar() {
  const [activeSection, setActiveSection] = useState<SectionId>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const probeY = 120;
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 28;

      if (nearBottom) {
        setActiveSection("contact");
        return;
      }

      let current: SectionId = "hero";
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  const surface = getSurfaceTheme(activeSection);

  const headerClasses =
    surface === "hero"
      ? "bg-transparent text-[#FBF9F5] border-b border-transparent"
      : surface === "light"
        ? "bg-[#F6F3EC]/85 backdrop-blur-md text-[#18181B] border-b border-[#18181B]/10"
        : "bg-[#0E0E10]/85 backdrop-blur-md text-[#FBF9F5] border-b border-white/10";

  const scrollToSection = (id: SectionId) => {
    setMobileOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${headerClasses}`}
      >
        <nav
          aria-label="Primary Navigation"
          className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 h-16 sm:h-18 flex items-center justify-between"
        >
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("hero");
            }}
            className="inline-flex items-center gap-2 font-serif text-xl sm:text-2xl tracking-[-0.01em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336] rounded-sm"
          >
            <span>{PORTFOLIO_CONFIG.person.name}</span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-[#E26336] translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          {/* Desktop Nav */}
          <ul className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`relative font-mono text-[11px] uppercase tracking-[0.16em] py-1.5 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336] rounded-sm ${
                      isActive
                        ? "opacity-100"
                        : "opacity-70 hover:opacity-100"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-1 h-1 rounded-full bg-[#E26336]"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Mobile Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-current/20 hover:border-current/40 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
          >
            <Menu className="w-4 h-4" />
          </button>
        </nav>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 360, damping: 36 }}
              aria-label="Mobile Navigation Drawer"
              className="fixed right-0 top-0 bottom-0 w-72 max-w-[85vw] bg-[#0E0E10] text-[#FBF9F5] border-l border-white/10 p-6 flex flex-col justify-between shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="inline-flex items-center gap-2 font-serif text-xl">
                    {PORTFOLIO_CONFIG.person.name}
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E26336]" />
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/15 text-[#FBF9F5]/80 hover:text-white hover:border-white/30 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <ul className="mt-8 space-y-2">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(item.id);
                          }}
                          className={`flex items-center justify-between px-3 py-3 rounded-lg font-mono text-xs uppercase tracking-[0.16em] transition-colors ${
                            isActive
                              ? "bg-white/8 text-[#FBF9F5]"
                              : "text-[#FBF9F5]/70 hover:text-[#FBF9F5] hover:bg-white/5"
                          }`}
                        >
                          <span>
                            <span className="text-[#E26336] mr-3">
                              0{idx + 1}
                            </span>
                            {item.label}
                          </span>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-[#E26336]" />
                          )}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-6 border-t border-white/10 space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#FBF9F5]/50">
                  {PORTFOLIO_CONFIG.person.location}
                </p>
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.person.email}`}
                  className="block text-sm text-[#F2B495] hover:underline"
                >
                  {PORTFOLIO_CONFIG.person.email}
                </a>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
