export type ProjectCategory = "Enterprise AI Systems" | "Full-Stack AI";

export type ProjectVisualType =
  | "mock-interviewer"
  | "voice-analytics"
  | "customer-intelligence"
  | "credit-narrative"
  | "vision-mcc";

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  badge: string;
  summary: string;
  stack: string[];
  visualType: ProjectVisualType;
  liveDemoUrl?: string;
  repoUrl?: string;
  architectureOverview: string;
  pipelineStages: string[];
  engineeringChallenges: string[];
}

export interface ExperienceItem {
  id: string;
  period: string;
  role: string;
  organization: string;
  summary: string;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export const PORTFOLIO_CONFIG = {
  person: {
    name: "Udit Soni",
    monogram: "US",
    title: "AI Engineer",
    eyebrow: "// AI ENGINEER",
    location: "MUMBAI, INDIA",
    focusArea: "GENAI & AGENTIC AI",
    experienceTenure: "2.4+ YEARS",
    email: "uditsoni490@gmail.com",
    gmailComposeUrl:
      "https://mail.google.com/mail/?view=cm&to=uditsoni490@gmail.com&su=Connecting%20via%20Portfolio",
    academicBadge:
      "M.Sc. Mathematics & Scientific Computing · NIT Warangal · Inspire Scholar",
  },
  seo: {
    title: "Udit Soni — AI Engineer | Generative AI & Agentic Systems",
    description:
      "Portfolio of Udit Soni, AI Engineer specializing in Generative AI, Agentic RAG, multimodal LLM architectures, and production LLMOps systems.",
    siteUrl: "https://uditsoni.vercel.app",
  },
  socials: {
    // Replace these placeholders with your actual profile URLs
    linkedinUrl: "https://www.linkedin.com/in/udit-soni-95ab2b236/",
    githubUrl: "https://github.com/udit1294",
  },
  media: {
    portraitPath: "/images/udit-portrait.jpg",
    avatarVideoPath: "/media/avatar-intro.mp4",
    avatarPosterPath: "/media/avatar-video-poster.jpg",
  },
  resume: {
    // Keep false to route resume requests 1-to-1 via the contact form,
    // or set allowDirectDownload: true and drop your PDF in public/resume/Udit-Soni-Resume.pdf
    allowDirectDownload: false,
    publicPdfPath: "/resume/Udit-Soni-Resume.pdf",
  },
  hero: {
    taglineBefore: "Building ",
    taglineHighlight: "production",
    taglineAfter: " GenAI and agentic systems that scale.",
    intro:
      "AI Engineer specializing in Generative AI, Agentic RAG, and multimodal LLM systems — taking architectures from research prototypes to reliable enterprise deployments, backed by an M.Sc. in Mathematics & Scientific Computing from NIT Warangal.",
  },
  about: {
    eyebrow: "01 / ABOUT",
    headlineBefore: "I care about the details — from clean ",
    headlineHighlight: "agentic",
    headlineAfter: " pipelines to reliable evaluation.",
    paragraphs: [
      "With a foundation in applied mathematics and scientific computing from NIT Warangal, I approach Generative AI as an engineering discipline rather than prompt experimentation. My work focuses on turning emerging language and vision models into deterministic, observable systems that hold up under enterprise constraints.",
      "Across banking and product engineering, I design RAG and Agentic RAG workflows, multi-agent orchestration graphs, multilingual voice and vision-language pipelines, and automated evaluation harnesses using ROUGE, BERTScore, and custom domain validators — ensuring every deployment is auditable, resilient, and built for real-world scale.",
    ],
  },
  skillGroups: [
    {
      category: "GenAI & Agents",
      skills: [
        "LLMs",
        "VLMs",
        "RAG / Agentic RAG",
        "LangGraph",
        "LangChain",
        "AutoGen",
        "LangSmith",
        "Prompt Engineering",
      ],
    },
    {
      category: "ML & Core",
      skills: [
        "Python",
        "PyTorch",
        "TensorFlow",
        "NLP",
        "Computer Vision",
        "SQL",
      ],
    },
    {
      category: "Cloud & MLOps",
      skills: ["Databricks", "GCP", "Microsoft Azure", "LLMOps", "CI/CD"],
    },
  ] satisfies SkillGroup[],
  experience: [
    {
      id: "icici-bank",
      period: "2024 — PRESENT",
      role: "AI Engineer",
      organization: "ICICI Bank",
      summary:
        "Architecting and deploying production Generative AI, multi-agent, and multimodal systems across enterprise banking workflows. Built scalable multilingual speech-to-text and LLM analytics pipelines on Databricks, unified omnichannel customer intelligence using agentic orchestration, automated structured financial narrative generation with open-source LLMs and automated evaluation checks, and deployed Vision-Language + LLM pipelines for automated merchant categorization.",
      tags: [
        "Databricks",
        "LangGraph",
        "Llama3",
        "Qwen2.5-VL",
        "LLMOps",
        "Python",
      ],
    },
    {
      id: "nitw-tnp",
      period: "2023 — 2024",
      role: "Training & Placement Coordinator",
      organization: "NIT Warangal",
      summary:
        "Led campus recruitment coordination between engineering/science cohorts and hiring organizations, streamlining technical evaluation schedules, recruiter communication, and placement operations.",
      tags: ["Leadership", "Operations", "Stakeholder Management"],
    },
    {
      id: "nitw-msc",
      period: "2022 — 2024",
      role: "M.Sc. in Mathematics & Scientific Computing",
      organization: "National Institute of Technology (NIT), Warangal",
      summary:
        "Focused on applied mathematics, statistical modeling, optimization, and scientific computing. Awarded the Inspire Scholarship for academic merit.",
      tags: ["Statistics", "Scientific Computing", "Inspire Scholar"],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: "ai-mock-interviewer",
      title: "AI Mock Interviewer",
      subtitle: "Personal Project · Full-Stack AI",
      category: "Full-Stack AI",
      badge: "Personal Project · Full-Stack AI",
      summary:
        "Full-stack interactive AI mock interview platform featuring real-time browser speech-to-text, adaptive conversational interviewing, and structured LLM feedback.",
      stack: [
        "Next.js",
        "TypeScript",
        "Google Gemini",
        "OpenAI API",
        "LangChain",
        "Web Speech API",
      ],
      visualType: "mock-interviewer",
      architectureOverview:
        "Built a browser-native conversational interview engine combining low-latency Web Speech API transcription with structured LangChain prompt state machines backed by Google Gemini and OpenAI APIs. The interviewer dynamically adapts follow-up depth based on candidate responses and concludes each session with rubric-based evaluation across technical clarity, problem decomposition, and communication.",
      pipelineStages: [
        "Browser Web Speech API Capture & Silence Framing",
        "Role-Specific Context & Session Memory State",
        "Adaptive Follow-Up Question Orchestration (LangChain)",
        "Structured JSON Rubric & Actionable Feedback Synthesizer",
      ],
      engineeringChallenges: [
        "Handling browser speech-recognition interim transcripts and pause boundaries smoothly without cutting off multi-sentence technical answers.",
        "Enforcing deterministic structured evaluation output across Gemini and OpenAI providers while maintaining natural conversational turn-taking.",
        "Designing zero-friction client state transitions so candidates move seamlessly from voice input to synthesized feedback.",
      ],
    },
    {
      id: "multilingual-voice-analytics",
      title: "Multilingual Voice Analytics Pipeline",
      subtitle: "Enterprise System · Architecture Case Study",
      category: "Enterprise AI Systems",
      badge: "Enterprise System · Architecture Case Study",
      summary:
        "End-to-end production Databricks pipeline integrating telephony APIs with Indic multilingual speech-to-text and LLM-driven call summarization, sentiment, intent, and classification workflows.",
      stack: [
        "Databricks",
        "AI4Bharat Indic Seamless",
        "LLMs",
        "NLP",
        "Python",
      ],
      visualType: "voice-analytics",
      architectureOverview:
        "Designed a modular batch-and-stream audio processing pipeline on Databricks connecting enterprise telephony ingestion APIs with Indic multilingual speech recognition (AI4Bharat Indic Seamless) and downstream LLM reasoning tasks. Transcripts pass through normalized speaker segmentation, PII-aware preprocessing, and structured LLM extraction for summarization, sentiment polarity, intent tagging, and taxonomy classification.",
      pipelineStages: [
        "Telephony Audio Ingestion & Format Normalization",
        "Multilingual ASR Inference (AI4Bharat Indic Seamless)",
        "Transcript Cleaning & Speaker Context Structuring",
        "Parallel LLM Summarization, Sentiment & Intent Tagging",
        "Delta Lake Persistence & Downstream Analytics Ready Views",
      ],
      engineeringChallenges: [
        "Accommodating code-mixed Indian languages, regional accents, and telephony acoustic noise before downstream LLM reasoning.",
        "Orchestrating fault-tolerant distributed inference stages on Databricks with idempotent retries and schema validation.",
        "Ensuring consistent JSON classification taxonomy compliance across long, multi-turn customer conversations.",
      ],
    },
    {
      id: "agentic-customer-intelligence",
      title: "Agentic Customer Intelligence Layer",
      subtitle: "Enterprise System · Architecture Case Study",
      category: "Enterprise AI Systems",
      badge: "Enterprise System · Architecture Case Study",
      summary:
        "Multi-source agentic integration platform synthesizing omnichannel customer interactions with structured financial signals into contextual summaries and tailored recommendations via open-source LLMs.",
      stack: ["Agentic AI", "Llama3", "LangGraph", "RAG", "Python"],
      visualType: "customer-intelligence",
      architectureOverview:
        "Engineered a stateful LangGraph multi-agent orchestration layer that fuses heterogeneous interaction streams (voice transcripts, emails, chat logs) with structured transactional and account signals. Specialized retriever and synthesizer nodes assemble grounded customer context before open-source Llama3 models generate concise relationship briefs and next-best contextual actions.",
      pipelineStages: [
        "Omnichannel Event Ingestion (Voice · Email · Chat · Signals)",
        "Hybrid Vector + Structured Signal Retrieval (Agentic RAG)",
        "LangGraph State Routing & Conflict Resolution Nodes",
        "Grounded Llama3 Context Synthesis & Recommendation Engine",
      ],
      engineeringChallenges: [
        "Reconciling temporal order and conflicting context across asynchronous unstructured channels and structured tabular signals.",
        "Bounding retrieval scope and agent graph loops to guarantee predictable latency and deterministic citations.",
        "Running open-source Llama3 inference with strict grounding guardrails so generated summaries never hallucinate unverified customer states.",
      ],
    },
    {
      id: "credit-narrative-evaluation",
      title: "Automated Credit Narrative & Evaluation Engine",
      subtitle: "Enterprise System · Architecture Case Study",
      category: "Enterprise AI Systems",
      badge: "Enterprise System · Architecture Case Study",
      summary:
        "Open-source LLM system synthesizing structured financial ratios and balance-sheet indicators into consistent credit-health narratives guarded by automated multi-metric evaluation pipelines.",
      stack: [
        "Open-Source LLMs",
        "ROUGE",
        "BERTScore",
        "Prompt Engineering",
        "LLMOps",
      ],
      visualType: "credit-narrative",
      architectureOverview:
        "Built a deterministic data-to-text narrative generation pipeline converting structured financial statements, liquidity/leverage ratios, and trend indicators into standardized credit assessment prose. Every generated section passes through an automated LLMOps evaluation gate combining ROUGE, BERTScore semantic similarity, and custom rule-based numeric consistency validators prior to human review.",
      pipelineStages: [
        "Structured Balance-Sheet & Financial Ratio Normalization",
        "Section-Scoped Prompt Templates & Open-Source LLM Synthesis",
        "Automated Numeric Factuality & Sign-Check Validators",
        "Multi-Metric Scoring Gate (ROUGE · BERTScore · Custom Rules)",
      ],
      engineeringChallenges: [
        "Eliminating numerical drift or directional mismatches between input financial ratios and generated prose commentary.",
        "Designing automated domain validators alongside ROUGE and BERTScore to catch subtle financial reasoning errors.",
        "Maintaining uniform tone and analytical structure across diverse entity profiles using open-source weights.",
      ],
    },
    {
      id: "vision-ai-mcc",
      title: "Vision AI Merchant Categorization (MCC)",
      subtitle: "Enterprise System · Architecture Case Study",
      category: "Enterprise AI Systems",
      badge: "Enterprise System · Architecture Case Study",
      summary:
        "Production multimodal classification pipeline pairing Vision-Language image understanding with contextual LLM reasoning for automated merchant category assignment.",
      stack: ["Qwen2.5-VL", "Llama3", "Computer Vision", "Multimodal AI"],
      visualType: "vision-mcc",
      architectureOverview:
        "Architected a two-stage multimodal inference workflow combining Qwen2.5-VL visual perception with Llama3 contextual taxonomy reasoning. The VLM extracts storefront cues, signage text, inventory context, and visual descriptors from merchant imagery, which are then reconciled with business metadata by an LLM classifier to output calibrated Merchant Category Code assignments.",
      pipelineStages: [
        "Merchant Imagery Preprocessing & Quality Filtering",
        "Visual Cue & Signage Extraction (Qwen2.5-VL)",
        "Metadata Enrichment & Taxonomy Grounding",
        "Contextual MCC Classification & Confidence Routing (Llama3)",
      ],
      engineeringChallenges: [
        "Extracting reliable business-type signals from cluttered, low-light, or partially occluded real-world storefront photographs.",
        "Disambiguating overlapping retail and service categories by fusing visual observations with merchant registration context.",
        "Building confidence-aware fallback routing for ambiguous visual inputs.",
      ],
    },
  ] satisfies ProjectItem[],
  contact: {
    eyebrow: "04 / GET IN TOUCH",
    headlineBefore: "Let's build something ",
    headlineHighlight: "meaningful",
    headlineAfter: " together.",
    subcopy:
      "Open to AI Engineering roles, production GenAI architecture collaborations, and technical conversations around Agentic RAG, multimodal systems, and LLMOps.",
    topics: [
      "AI Engineering Role",
      "Collaboration / Consulting",
      "Resume Request",
      "General Hello",
    ] as const,
  },
};
