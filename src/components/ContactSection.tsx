"use client";

import { FormEvent, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Copy,
  Download,
  FileText,
  Loader2,
  Mail,
  Send,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GitHubIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

type Topic = (typeof PORTFOLIO_CONFIG.contact.topics)[number];

interface SubmitFeedback {
  type: "success" | "error";
  text: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState<Topic>(PORTFOLIO_CONFIG.contact.topics[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // Honeypot field
  const [copied, setCopied] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);

  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.person.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setFeedback({
        type: "error",
        text: `Copy unavailable — please email ${PORTFOLIO_CONFIG.person.email}.`,
      });
    }
  };

  const handleRequestResume = () => {
    setTopic("Resume Request");
    if (!message.trim()) {
      setMessage(
        "Hi Udit, I'd like to request a copy of your full resume regarding ",
      );
    }
    setTimeout(() => {
      messageRef.current?.focus();
      const len = messageRef.current?.value.length ?? 0;
      messageRef.current?.setSelectionRange(len, len);
    }, 60);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (name.trim().length < 2) {
      setFeedback({
        type: "error",
        text: "Please enter your name (at least 2 characters).",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFeedback({
        type: "error",
        text: "Please enter a valid email address.",
      });
      return;
    }

    if (message.trim().length < 10) {
      setFeedback({
        type: "error",
        text: "Please write a brief message (at least 10 characters).",
      });
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          website,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setFeedback({
          type: "error",
          text:
            data.error ||
            "Something went wrong while sending. Please try Gmail directly.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text:
          data.message ||
          "Message received! I'll respond from my Gmail shortly.",
      });
      setName("");
      setEmail("");
      setMessage("");
      setWebsite("");
    } catch {
      setFeedback({
        type: "error",
        text: "Network error — please try again or open Gmail directly.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0E0E10] text-[#FBF9F5] py-24 sm:py-32 px-6 sm:px-10 lg:px-12 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
        {/* Left Column: Direct Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#E26336]">
            {PORTFOLIO_CONFIG.contact.eyebrow}
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-[-0.015em] text-[#FBF9F5]">
            {PORTFOLIO_CONFIG.contact.headlineBefore}
            <em className="italic text-[#E26336]">
              {PORTFOLIO_CONFIG.contact.headlineHighlight}
            </em>
            {PORTFOLIO_CONFIG.contact.headlineAfter}
          </h2>

          <p className="mt-5 text-[15px] sm:text-base leading-[1.75] text-[#A1A1AA] max-w-md">
            {PORTFOLIO_CONFIG.contact.subcopy}
          </p>

          {/* Direct Quick-Action Buttons */}
          <div className="mt-9 space-y-3.5 max-w-md">
            {/* 1. 1-Click Copy Email */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full flex items-center justify-between gap-3 rounded-xl border border-[#26262A] bg-[#161619] hover:border-[#E26336]/55 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-8 h-8 rounded-lg bg-[#E26336]/14 border border-[#E26336]/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-[#E26336]" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                    1-Click Copy Email
                  </p>
                  <p className="text-sm font-medium text-[#FBF9F5] truncate">
                    {PORTFOLIO_CONFIG.person.email}
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#F2B495] shrink-0">
                {copied ? (
                  <>
                    <Check className="w-3 h-3 text-[#E26336]" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy</span>
                  </>
                )}
              </span>
            </button>

            {/* 2. Open Directly in Gmail Web */}
            <a
              href={PORTFOLIO_CONFIG.person.gmailComposeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-between gap-3 rounded-xl border border-[#26262A] bg-[#161619] hover:border-[#E26336]/55 px-4 py-3.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
            >
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0">
                  <Send className="w-4 h-4 text-[#F2B495]" />
                </span>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#71717A]">
                    Direct Compose
                  </p>
                  <p className="text-sm font-medium text-[#FBF9F5]">
                    Open Directly in Gmail Web
                  </p>
                </div>
              </div>
              <span className="font-mono text-xs text-[#E26336]">↗</span>
            </a>

            {/* 3. Request Full Resume (or Download if enabled in portfolio.ts) */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={handleRequestResume}
                className="inline-flex items-center gap-2 rounded-full border border-[#E26336]/45 bg-[#E26336]/12 hover:bg-[#E26336] px-4 py-2.5 text-xs font-medium text-[#FBF9F5] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Request Full Resume</span>
              </button>

              {PORTFOLIO_CONFIG.resume.allowDirectDownload && (
                <a
                  href={PORTFOLIO_CONFIG.resume.publicPdfPath}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] hover:border-white/30 px-4 py-2.5 text-xs font-medium text-[#FBF9F5] transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
              )}

              <div className="flex items-center gap-2 ml-auto">
                <a
                  href={PORTFOLIO_CONFIG.socials.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Udit Soni on LinkedIn"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#26262A] bg-[#161619] text-[#D4D4D8] hover:text-[#FBF9F5] hover:border-[#E26336] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
                >
                  <LinkedInIcon className="w-4 h-4" />
                </a>

                <a
                  href={PORTFOLIO_CONFIG.socials.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Udit Soni on GitHub"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#26262A] bg-[#161619] text-[#D4D4D8] hover:text-[#FBF9F5] hover:border-[#E26336] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336]"
                >
                  <GitHubIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Interactive Gmail Contact Form */}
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
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#26262A] bg-[#161619] p-6 sm:p-8 lg:p-10 space-y-5 shadow-[0_24px_70px_-30px_rgba(0,0,0,0.85)]"
          >
            {/* Hidden Honeypot for Bot Protection */}
            <div
              aria-hidden="true"
              className="absolute -left-[9999px] w-px h-px overflow-hidden"
            >
              <label htmlFor="contact-website">Website</label>
              <input
                id="contact-website"
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full rounded-xl border border-[#26262A] bg-[#0E0E10] px-4 py-3 text-sm text-[#FBF9F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#E26336] transition-colors [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#0E0E10] [&:-webkit-autofill]:[-webkit-text-fill-color:#FBF9F5]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full rounded-xl border border-[#26262A] bg-[#0E0E10] px-4 py-3 text-sm text-[#FBF9F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#E26336] transition-colors [&:-webkit-autofill]:shadow-[inset_0_0_0_1000px_#0E0E10] [&:-webkit-autofill]:[-webkit-text-fill-color:#FBF9F5]"
                />
              </div>
            </div>

            <div>
              <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2.5">
                Topic
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {PORTFOLIO_CONFIG.contact.topics.map((option) => {
                  const selected = topic === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setTopic(option)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E26336] ${
                        selected
                          ? "border-[#E26336] bg-[#E26336]/14 text-[#FBF9F5]"
                          : "border-[#26262A] bg-[#0E0E10] text-[#A1A1AA] hover:border-white/20 hover:text-[#FBF9F5]"
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] mb-2"
              >
                Message
              </label>
              <textarea
                ref={messageRef}
                id="contact-message"
                name="message"
                rows={5}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share details on the role, architecture challenge, or project..."
                className="w-full rounded-xl border border-[#26262A] bg-[#0E0E10] px-4 py-3 text-sm text-[#FBF9F5] placeholder:text-[#52525B] focus:outline-none focus:border-[#E26336] transition-colors resize-y"
              />
            </div>

            {/* Inline Status Toast */}
            <AnimatePresence mode="wait">
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  role="status"
                  className={`rounded-xl border px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                    feedback.type === "success"
                      ? "border-[#E26336]/45 bg-[#E26336]/12 text-[#FBF9F5]"
                      : "border-red-500/40 bg-red-500/10 text-red-200"
                  }`}
                >
                  {feedback.text}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]">
                Routes directly to Gmail with reply-to
              </p>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E26336] hover:bg-[#EB744A] disabled:opacity-60 disabled:cursor-not-allowed px-6 py-3 text-sm font-medium text-[#FBF9F5] shadow-[0_12px_28px_rgba(226,99,54,0.28)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B495]"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
