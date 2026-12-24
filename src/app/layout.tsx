import type { Metadata } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { PORTFOLIO_CONFIG } from "@/data/portfolio";
import { MotionProvider } from "@/components/MotionProvider";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: PORTFOLIO_CONFIG.seo.title,
  description: PORTFOLIO_CONFIG.seo.description,
  keywords: [
    "Udit Soni",
    "AI Engineer",
    "Generative AI",
    "Agentic RAG",
    "LangGraph",
    "Multimodal LLM",
    "LLMOps",
    "NIT Warangal",
    "Mumbai AI Engineer",
  ],
  authors: [{ name: PORTFOLIO_CONFIG.person.name }],
  openGraph: {
    title: PORTFOLIO_CONFIG.seo.title,
    description: PORTFOLIO_CONFIG.seo.description,
    type: "website",
    locale: "en_IN",
    siteName: `${PORTFOLIO_CONFIG.person.name} — AI Engineer`,
  },
  twitter: {
    card: "summary_large_image",
    title: PORTFOLIO_CONFIG.seo.title,
    description: PORTFOLIO_CONFIG.seo.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${instrumentSerif.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#0E0E10] text-[#18181B] font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
