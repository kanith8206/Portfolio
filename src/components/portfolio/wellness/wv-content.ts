/**
 * AI WellnessVision — case-study content.
 *
 * Single source of truth for every word rendered on the premium detail page.
 * Keeps the section components purely presentational.
 *
 * HONESTY RULES baked into this data:
 *  - Metrics are labelled as REPORTED PROJECT RESULTS, never clinical claims.
 *  - Gallery items are placeholders — no generated imagery passes as product UI.
 *  - Links without real URLs render as disabled "to be added" placeholders.
 */

import {
  Activity,
  Atom,
  Blocks,
  Bot,
  BrainCircuit,
  Database,
  DatabaseZap,
  Eye,
  Flame,
  KeyRound,
  LayoutDashboard,
  MessageCircleHeart,
  MonitorSmartphone,
  Network,
  Salad,
  ScanEye,
  ScanFace,
  Server,
  Smile,
  Stethoscope,
  Terminal,
  Watch,
  WifiOff,
  Zap,
  Languages,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const WV_NAME = "AI WellnessVision";
export const WV_TAGLINE =
  "Bridging Image Recognition and Conversational AI for Inclusive Preventive Care.";

export const WV_CATEGORIES = [
  "Artificial Intelligence",
  "Healthcare",
  "Computer Vision",
  "Full Stack",
] as const;

export const WV_HERO_STATS = [
  { value: "8", label: "Analysis capabilities" },
  { value: "6", label: "Languages supported" },
  { value: "2", label: "Reported benchmarks" },
] as const;

/* ------------------------------------------------------------------ */
/* Features — six interactive cards                                    */
/* ------------------------------------------------------------------ */

export interface WvFeature {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Short capability tag shown on the card */
  tag: string;
  /** Tailwind class bundles for the card's accent tint */
  iconWrap: string;
  chip: string;
  glow: string;
}

export const WV_FEATURES: WvFeature[] = [
  {
    icon: ScanFace,
    title: "AI Skin Analysis",
    description:
      "Computer-vision models examine skin images and surface preliminary wellness insights — with Grad-CAM revealing exactly what the model looked at.",
    tag: "Computer Vision",
    iconWrap: "bg-violet-100 text-violet-700",
    chip: "border-violet-200 bg-violet-50 text-violet-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(124,58,237,0.4)]",
  },
  {
    icon: Eye,
    title: "AI Eye Analysis",
    description:
      "Image recognition applied to eye imagery flags early wellness indicators, giving users a reason to follow up before problems escalate.",
    tag: "Image Recognition",
    iconWrap: "bg-sky-100 text-sky-700",
    chip: "border-sky-200 bg-sky-50 text-sky-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(2,132,199,0.4)]",
  },
  {
    icon: Salad,
    title: "Diet Intelligence",
    description:
      "AI-assisted diet and nutrition analysis helps users understand their eating patterns and make informed everyday choices.",
    tag: "Nutrition AI",
    iconWrap: "bg-teal-100 text-teal-700",
    chip: "border-teal-200 bg-teal-50 text-teal-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(15,118,110,0.4)]",
  },
  {
    icon: Smile,
    title: "Emotion Recognition",
    description:
      "Deep-learning emotion recognition adds emotional-wellbeing context, so insights reflect more than numbers alone.",
    tag: "Deep Learning",
    iconWrap: "bg-cyan-100 text-cyan-700",
    chip: "border-cyan-200 bg-cyan-50 text-cyan-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(14,116,144,0.4)]",
  },
  {
    icon: MessageCircleHeart,
    title: "AI Wellness Assistant",
    description:
      "A conversational health assistant that discusses results, answers questions, and suggests next steps — in the user's own language.",
    tag: "Conversational AI",
    iconWrap: "bg-purple-100 text-purple-700",
    chip: "border-purple-200 bg-purple-50 text-purple-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(147,51,234,0.4)]",
  },
  {
    icon: Activity,
    title: "Health Analytics",
    description:
      "A dashboard consolidates every analysis into longitudinal wellness trends — easy to read, easy to act on over time.",
    tag: "Data Insights",
    iconWrap: "bg-blue-100 text-blue-700",
    chip: "border-blue-200 bg-blue-50 text-blue-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.4)]",
  },
];

/* ------------------------------------------------------------------ */
/* Inclusive by design                                                 */
/* ------------------------------------------------------------------ */

export const WV_LANGUAGES = [
  { native: "English", code: "EN" },
  { native: "தமிழ்", code: "TA" },
  { native: "മലയാളം", code: "ML" },
  { native: "ಕನ್ನಡ", code: "KN" },
  { native: "తెలుగు", code: "TE" },
  { native: "हिन्दी", code: "HI" },
] as const;

export const WV_INCLUSION = [
  {
    icon: WifiOff,
    title: "Rural & limited-connectivity access",
    text: "Redis-backed caching and offline-friendly design keep the platform responsive where internet access is unreliable.",
  },
  {
    icon: Languages,
    title: "Six-language experience",
    text: "English, Tamil, Malayalam, Kannada, Telugu, and Hindi — insights are explained in the language the user thinks in.",
  },
  {
    icon: ScanEye,
    title: "Explainable by default",
    text: "Grad-CAM visualisations show which regions drove each prediction, turning model attention into user trust.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Architecture — five-stage pipeline                                  */
/* ------------------------------------------------------------------ */

export interface WvPipelineStage {
  icon: LucideIcon;
  name: string;
  role: string;
  nodes: string[];
  iconWrap: string;
}

export const WV_PIPELINE: WvPipelineStage[] = [
  {
    icon: MonitorSmartphone,
    name: "React Frontend",
    role: "Capture & converse",
    nodes: ["Image capture", "Chat UI", "Multilingual views"],
    iconWrap: "bg-sky-100 text-sky-700",
  },
  {
    icon: Server,
    name: "FastAPI Backend",
    role: "Orchestration · JWT-secured",
    nodes: ["Auth (JWT)", "Job routing", "Response assembly"],
    iconWrap: "bg-violet-100 text-violet-700",
  },
  {
    icon: BrainCircuit,
    name: "AI / ML Models",
    role: "PyTorch · TensorFlow",
    nodes: ["Vision models", "Emotion engine", "Conversational AI"],
    iconWrap: "bg-purple-100 text-purple-700",
  },
  {
    icon: Database,
    name: "PostgreSQL + Redis",
    role: "Persistence & hot cache",
    nodes: ["Analysis records", "Sessions", "Model cache"],
    iconWrap: "bg-teal-100 text-teal-700",
  },
  {
    icon: LayoutDashboard,
    name: "Results & Analytics",
    role: "Insight delivery",
    nodes: ["Wellness trends", "Reports", "Assistant context"],
    iconWrap: "bg-cyan-100 text-cyan-700",
  },
];

/* ------------------------------------------------------------------ */
/* Tech stack — categorised                                            */
/* ------------------------------------------------------------------ */

export interface WvTechItem {
  name: string;
  icon: LucideIcon;
  note: string;
}

export interface WvTechCategory {
  icon: LucideIcon;
  name: string;
  role: string;
  items: WvTechItem[];
}

export const WV_TECH: WvTechCategory[] = [
  {
    icon: MonitorSmartphone,
    name: "Frontend",
    role: "What users touch",
    items: [
      { name: "React.js", icon: Atom, note: "Component-driven interface" },
    ],
  },
  {
    icon: Server,
    name: "Backend",
    role: "APIs & security",
    items: [
      { name: "Python", icon: Terminal, note: "Core service language" },
      { name: "FastAPI", icon: Zap, note: "High-performance API layer" },
      { name: "JWT", icon: KeyRound, note: "Stateless authentication" },
    ],
  },
  {
    icon: BrainCircuit,
    name: "AI / ML",
    role: "The intelligence core",
    items: [
      { name: "PyTorch", icon: Flame, note: "Deep-learning research models" },
      { name: "TensorFlow", icon: Network, note: "Production inference" },
      { name: "Computer Vision & DL", icon: ScanFace, note: "Skin, eye & emotion analysis" },
      { name: "Grad-CAM", icon: ScanEye, note: "Explainable AI heatmaps" },
    ],
  },
  {
    icon: Database,
    name: "Data & Caching",
    role: "Memory of the platform",
    items: [
      { name: "PostgreSQL", icon: Database, note: "Relational health records" },
      { name: "Redis", icon: DatabaseZap, note: "Cache & session store" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Performance — reported results, clearly framed                      */
/* ------------------------------------------------------------------ */

export interface WvMetric {
  id: string;
  label: string;
  reported: number;
  baseline: number;
  note: string;
}

export const WV_METRICS: WvMetric[] = [
  {
    id: "skin-lesion",
    label: "Skin lesion classification",
    reported: 91,
    baseline: 86,
    note: "Vision-model classification result reported within the project's own evaluation setup, compared with its 86% baseline configuration.",
  },
  {
    id: "heart-rate",
    label: "Heart-rate-related metric",
    reported: 89,
    baseline: 83,
    note: "Heart-rate-related model result reported within the project's own evaluation setup, compared with its 83% baseline configuration.",
  },
];

export const WV_METRICS_DISCLAIMER =
  "These figures are reported results from the project's own experimental evaluation — not clinically validated performance. They are shared to document engineering progress and must not be read as medical claims, diagnostic accuracy, or health advice.";

/* ------------------------------------------------------------------ */
/* Screenshot gallery — honest placeholders                            */
/* ------------------------------------------------------------------ */

export interface WvGalleryItem {
  id: string;
  title: string;
  caption: string;
  icon: LucideIcon;
  /** Where the real screenshot should be dropped, relative to /public */
  path: string;
}

export const WV_GALLERY: WvGalleryItem[] = [
  {
    id: "dashboard",
    title: "Wellness Dashboard",
    caption: "Overview of analyses, trends, and the assistant in one view.",
    icon: LayoutDashboard,
    path: "public/images/wellnessvision/dashboard.png",
  },
  {
    id: "skin-analysis",
    title: "AI Skin Analysis",
    caption: "Capture flow, Grad-CAM heatmap, and the reported result view.",
    icon: ScanFace,
    path: "public/images/wellnessvision/skin-analysis.png",
  },
  {
    id: "eye-analysis",
    title: "AI Eye Analysis",
    caption: "Eye-image analysis flow with its preliminary insight panel.",
    icon: Eye,
    path: "public/images/wellnessvision/eye-analysis.png",
  },
  {
    id: "diet",
    title: "Diet & Nutrition",
    caption: "Dietary analysis view with nutrition breakdown.",
    icon: Salad,
    path: "public/images/wellnessvision/diet-nutrition.png",
  },
  {
    id: "assistant",
    title: "AI Wellness Assistant",
    caption: "Multilingual conversation flow with the health assistant.",
    icon: Bot,
    path: "public/images/wellnessvision/assistant.png",
  },
  {
    id: "analytics",
    title: "Health Analytics",
    caption: "Longitudinal wellness trends across analyses.",
    icon: Activity,
    path: "public/images/wellnessvision/analytics.png",
  },
];

export const WV_GALLERY_NOTE =
  "These slots intentionally stay empty until real application screenshots exist — no generated imagery is presented as product UI. Drop screenshots into the listed paths to replace each placeholder.";

/* ------------------------------------------------------------------ */
/* Challenges & innovation                                             */
/* ------------------------------------------------------------------ */

export const WV_CHALLENGES = [
  {
    title: "Vision → conversation",
    text: "Turning structured computer-vision outputs into natural dialogue a non-clinical user can actually act on.",
  },
  {
    title: "Explanations people trust",
    text: "Making Grad-CAM heatmaps genuinely readable — model attention must build trust, not confusion.",
  },
  {
    title: "Six languages, one meaning",
    text: "Delivering consistent wellness guidance across English, Tamil, Malayalam, Kannada, Telugu, and Hindi without losing nuance.",
  },
  {
    title: "Weak networks, real users",
    text: "Caching and graceful degradation for rural, limited-connectivity use — the platform must survive a dropped connection.",
  },
] as const;

export const WV_INNOVATIONS = [
  {
    title: "One pipeline, two senses",
    text: "Image recognition and conversational AI share a single flow: analysis results become the assistant's context, so users can ask 'why?' immediately.",
  },
  {
    title: "Explainability as a UX element",
    text: "Grad-CAM is treated as part of the product surface, not a research afterthought — transparency is designed in.",
  },
  {
    title: "Prevention-first inclusivity",
    text: "The platform targets the earliest, cheapest intervention point: preliminary insights in the user's language, reachable on weak networks.",
  },
  {
    title: "Honest AI positioning",
    text: "Every result is framed as a preliminary wellness insight that complements — never replaces — professional care.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Roadmap                                                             */
/* ------------------------------------------------------------------ */

export const WV_ROADMAP = [
  {
    icon: Watch,
    title: "Wearable integration",
    text: "Continuous passive signals from wearables flowing into the wellness picture.",
  },
  {
    icon: WifiOff,
    title: "Improved offline inference",
    text: "Core analyses running fully on-device when connectivity disappears.",
  },
  {
    icon: Blocks,
    title: "Expanded datasets",
    text: "Broader, more diverse training data for better model generalisation.",
  },
  {
    icon: Stethoscope,
    title: "Professional referrals",
    text: "Clear pathways that hand users off to healthcare professionals when a signal warrants it.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Footer CTA                                                          */
/* ------------------------------------------------------------------ */

export const WV_CTA = {
  title: "Explore the project further",
  text: "Repository, live deployment, and the research write-up will be linked here as they are published — nothing is invented in the meantime.",
} as const;

export const WV_DISCLAIMER_SHORT =
  "AI WellnessVision provides preliminary wellness insights for educational and preventive-care awareness. It is not a medical device and does not replace professional diagnosis.";
