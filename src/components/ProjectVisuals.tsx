"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Eye, Layers, Mic, Sparkles } from "lucide-react";
import type { ProjectVisualType } from "@/data/portfolio";

interface ProjectVisualProps {
  type: ProjectVisualType;
  hovered?: boolean;
}

const WAVE_BARS = [
  0.32, 0.58, 0.45, 0.88, 0.62, 0.96, 0.72, 0.52, 0.84, 0.66, 0.92, 0.48,
  0.74, 0.4,
];

const PIPELINE_BARS = [
  { label: "Ingest", height: 42, active: false },
  { label: "ASR", height: 68, active: false },
  { label: "Clean", height: 54, active: false },
  { label: "LLM", height: 92, active: true },
  { label: "Intent", height: 76, active: false },
  { label: "Store", height: 61, active: false },
];

const EVALUATION_METRICS = [
  { label: "ROUGE", tag: "Lexical Alignment" },
  { label: "BERTScore", tag: "Semantic Fidelity" },
  { label: "Custom Validators", tag: "Numeric Consistency" },
];

export function ProjectVisual({ type, hovered = false }: ProjectVisualProps) {
  if (type === "mock-interviewer") {
    return (
      <div className="relative h-48 sm:h-52 w-full rounded-xl bg-[#0D0D0F] border border-[#26262A] p-4 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-10 -top-10 w-40 h-40 rounded-full bg-[#E26336]/12 blur-2xl"
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1">
            <Mic className="w-3 h-3 text-[#E26336]" />
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FBF9F5]/80">
              Live Speech Stream
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#E26336]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E26336] animate-pulse" />
            Adaptive Turn
          </span>
        </div>

        {/* Waveform bars */}
        <div className="relative z-10 flex items-center justify-center gap-1.5 h-16 px-2">
          {WAVE_BARS.map((baseHeight, idx) => {
            const isHighlighted = idx >= 4 && idx <= 9;
            return (
              <motion.span
                key={idx}
                animate={{
                  scaleY: hovered
                    ? [baseHeight * 0.65, Math.min(1, baseHeight * 1.15), baseHeight * 0.7]
                    : [baseHeight * 0.75, baseHeight, baseHeight * 0.75],
                }}
                transition={{
                  duration: 1.4 + (idx % 4) * 0.25,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: idx * 0.08,
                }}
                style={{ height: "100%" }}
                className={`w-1.5 sm:w-2 rounded-full origin-center ${
                  isHighlighted
                    ? "bg-[#E26336] shadow-[0_0_12px_rgba(226,99,54,0.45)]"
                    : "bg-white/20"
                }`}
              />
            );
          })}
        </div>

        {/* Evaluation status strip */}
        <div className="relative z-10 grid grid-cols-3 gap-2">
          {["Transcript", "Reasoning", "Rubric"].map((step, i) => (
            <div
              key={step}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.1em] flex items-center justify-between ${
                i === 2
                  ? "border-[#E26336]/45 bg-[#E26336]/10 text-[#F2B495]"
                  : "border-white/8 bg-white/[0.02] text-[#A1A1AA]"
              }`}
            >
              <span>{step}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  i === 2 ? "bg-[#E26336]" : "bg-white/30"
                }`}
              />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "voice-analytics") {
    return (
      <div className="relative h-48 sm:h-52 w-full rounded-xl bg-[#0D0D0F] border border-[#26262A] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            Databricks Pipeline Stage Activity
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E26336]">
            Indic ASR → LLM
          </span>
        </div>

        <div className="flex items-end justify-between gap-2.5 h-28 pt-4 px-1">
          {PIPELINE_BARS.map((bar, idx) => (
            <div
              key={bar.label}
              className="flex-1 flex flex-col items-center justify-end h-full gap-2"
            >
              <motion.div
                initial={{ height: `${bar.height * 0.7}%` }}
                animate={{
                  height: hovered
                    ? `${Math.min(98, bar.height + 6)}%`
                    : `${bar.height}%`,
                }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.04,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`w-full rounded-t-md transition-colors ${
                  bar.active
                    ? "bg-[#E26336] shadow-[0_0_22px_rgba(226,99,54,0.45)]"
                    : "bg-white/14 hover:bg-white/24"
                }`}
              />
              <span
                className={`font-mono text-[9px] uppercase tracking-[0.08em] ${
                  bar.active ? "text-[#F2B495]" : "text-[#71717A]"
                }`}
              >
                {bar.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "customer-intelligence") {
    const sources = ["Voice", "Email", "Chat", "Signals"];
    return (
      <div className="relative h-48 sm:h-52 w-full rounded-xl bg-[#0D0D0F] border border-[#26262A] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            Omnichannel Node Convergence
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E26336]">
            LangGraph RAG
          </span>
        </div>

        <div className="relative grid grid-cols-[1fr_auto_1fr] items-center gap-3 my-auto">
          {/* Left Source Nodes */}
          <div className="space-y-1.5">
            {sources.map((source) => (
              <div
                key={source}
                className="flex items-center justify-between rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#D4D4D8]"
              >
                <span>{source}</span>
                <span className="w-1.5 h-1.5 rounded-full bg-white/35" />
              </div>
            ))}
          </div>

          {/* Center Agentic Node */}
          <div className="relative flex flex-col items-center">
            <motion.div
              animate={{
                boxShadow: hovered
                  ? "0 0 26px rgba(226,99,54,0.5)"
                  : "0 0 14px rgba(226,99,54,0.28)",
              }}
              transition={{ duration: 0.4 }}
              className="w-12 h-12 rounded-xl border border-[#E26336]/60 bg-[#E26336]/15 flex items-center justify-center"
            >
              <Layers className="w-5 h-5 text-[#E26336]" />
            </motion.div>
            <span className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#F2B495]">
              Agent Layer
            </span>
          </div>

          {/* Right Output Node */}
          <div className="rounded-xl border border-[#E26336]/35 bg-[#16161B] p-3 space-y-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-[#E26336]" />
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#FBF9F5]">
                Contextual Brief
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-white/15" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#E26336]/55" />
              <div className="h-1.5 w-3/5 rounded-full bg-white/10" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === "credit-narrative") {
    return (
      <div className="relative h-48 sm:h-52 w-full rounded-xl bg-[#0D0D0F] border border-[#26262A] p-4 flex flex-col justify-between overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
            Signal-to-Narrative Evaluation Gate
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E26336]">
            LLMOps Checks
          </span>
        </div>

        {/* Signal Bars */}
        <div className="grid grid-cols-5 gap-1.5 items-end h-10 px-1">
          {[38, 65, 52, 82, 70].map((w, idx) => (
            <div key={idx} className="space-y-1">
              <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  animate={{ width: hovered ? `${Math.min(100, w + 10)}%` : `${w}%` }}
                  transition={{ duration: 0.4 }}
                  className={`h-full rounded-full ${
                    idx === 3 ? "bg-[#E26336]" : "bg-white/35"
                  }`}
                />
              </div>
              <div className="h-1 w-2/3 rounded-full bg-white/8" />
            </div>
          ))}
        </div>

        {/* Evaluation Checkmarks */}
        <div className="space-y-1.5">
          {EVALUATION_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex items-center justify-between rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#E26336]" />
                <span className="font-mono text-[11px] text-[#FBF9F5]">
                  {metric.label}
                </span>
              </div>
              <span className="font-mono text-[10px] text-[#71717A]">
                {metric.tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // vision-mcc
  return (
    <div className="relative h-48 sm:h-52 w-full rounded-xl bg-[#0D0D0F] border border-[#26262A] p-4 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A1A1AA]">
          Dual-Stage Multimodal Pipeline
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#E26336]">
          VLM → LLM
        </span>
      </div>

      <div className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-2 my-auto">
        {/* Stage 1: Image Input */}
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex flex-col items-center justify-center gap-1.5 text-center">
          <div className="relative w-8 h-8 rounded border border-dashed border-white/30 flex items-center justify-center">
            <Eye className="w-3.5 h-3.5 text-[#D4D4D8]" />
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#A1A1AA]">
            Image Input
          </span>
        </div>

        <span className="font-mono text-xs text-[#E26336]">→</span>

        {/* Stage 2: VLM */}
        <motion.div
          animate={{
            borderColor: hovered
              ? "rgba(226,99,54,0.7)"
              : "rgba(226,99,54,0.4)",
          }}
          className="rounded-lg border bg-[#E26336]/12 p-2.5 flex flex-col items-center justify-center gap-1.5 text-center"
        >
          <span className="font-mono text-[10px] font-semibold text-[#F2B495]">
            Qwen2.5-VL
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#D4D4D8]">
            VLM Signals
          </span>
        </motion.div>

        <span className="font-mono text-xs text-[#E26336]">→</span>

        {/* Stage 3: Contextual Classifier */}
        <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5 flex flex-col items-center justify-center gap-1.5 text-center">
          <span className="font-mono text-[10px] font-semibold text-[#FBF9F5]">
            Llama3
          </span>
          <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#A1A1AA]">
            Classifier
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between border-t border-white/8 pt-2.5 font-mono text-[10px] text-[#71717A]">
        <span>Visual Cue Extraction</span>
        <span className="text-[#F2B495]">Contextual MCC Assignment</span>
      </div>
    </div>
  );
}
