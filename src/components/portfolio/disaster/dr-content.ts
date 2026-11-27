/**
 * Integrated Disaster Reporting & Emergency Response System — case-study content.
 *
 * Single source of truth for every word rendered on the premium detail page.
 * Content is grounded in the public repository (README, docs/ARCHITECTURE.md,
 * docker-compose.yml) — nothing is invented.
 *
 * HONESTY RULES baked into this data:
 *  - Impact statements describe design goals, never deployment metrics.
 *  - Gallery items are real screenshots shipped with the project repository.
 *  - The Live Demo link stays a disabled placeholder until a real URL exists.
 */

import {
  Boxes,
  BrainCircuit,
  Building2,
  Camera,
  Cloud,
  Database,
  Eye,
  LayoutDashboard,
  ListChecks,
  Mic,
  MonitorSmartphone,
  Network,
  Radar,
  ShieldCheck,
  Siren,
  Smartphone,
  MapPin,
  Rss,
  Zap,
  type LucideIcon,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const DR_NAME = "Integrated Disaster Reporting & Emergency Response System";
export const DR_SHORT = "Disaster Response System";
export const DR_TAGLINE =
  "Connecting citizens, emergency responders, and command administrators on one real-time coordination platform — SOS reporting, live GPS telemetry, and official NDMA alerts in a single loop.";

export const DR_CATEGORIES = [
  "Disaster Management",
  "Full Stack",
  "GIS & Mapping",
  "Progressive Web App",
] as const;

export const DR_HERO_STATS = [
  { value: "3", label: "Coordinated user roles" },
  { value: "9", label: "Core capabilities" },
  { value: "5 min", label: "Official-alert sync" },
] as const;

export const DR_HERO_SHOT = {
  src: "/images/projects/disaster/admin_live_operations_map_desktop_1440x900.png",
  alt: "Actual Disaster Response Mission Control screenshot: a tactical India map radar plotting incidents, responders, warnings and shelters beside emergency alert counters and a two-factor-guarded Emergency Broadcast Terminal",
  caption:
    "Actual application screenshot — the Mission Control dashboard, shipped with the project repository (docs/screenshots).",
} as const;

/* ------------------------------------------------------------------ */
/* Three coordinated roles                                             */
/* ------------------------------------------------------------------ */

export interface DrPersona {
  icon: LucideIcon;
  role: string;
  code: string;
  points: string[];
  iconWrap: string;
}

export const DR_PERSONAS: DrPersona[] = [
  {
    icon: Smartphone,
    role: "Citizen",
    code: "ROLE_Citizen",
    points: [
      "Geotagged photo & video distress reporting",
      "Audible SOS siren and silent GPS beacon",
      "Live responder tracking on the safety radar",
      "Offline-ready NDMA / NDRF survival guidance",
    ],
    iconWrap: "bg-sky-100 text-sky-700",
  },
  {
    icon: Radar,
    role: "Responder",
    code: "ROLE_Responder",
    points: [
      "Zone-isolated field operations console",
      "Live GPS, speed, heading & battery stream",
      "Five-stage mission lifecycle tracker",
      "Duty-mode switching with load safeguards",
    ],
    iconWrap: "bg-amber-100 text-amber-700",
  },
  {
    icon: Building2,
    role: "Command Admin",
    code: "ROLE_Admin",
    points: [
      "Central live sector operations radar",
      "Smart responder dispatch & assignment",
      "NDMA SACHET ingestion & broadcasts",
      "6-digit step-up 2FA security PIN",
    ],
    iconWrap: "bg-violet-100 text-violet-700",
  },
];

/* ------------------------------------------------------------------ */
/* Problem & solution — paired panels                                  */
/* ------------------------------------------------------------------ */

export const DR_PROBLEMS = [
  {
    title: "Civilian vulnerability",
    text: "Trapped citizens struggle to send exact GPS coordinates and media evidence to anyone who can act on them.",
  },
  {
    title: "Fragmented dispatch",
    text: "Control rooms lack real-time visibility into responder proximity and workload, so dispatch becomes guesswork.",
  },
  {
    title: "Stale telemetry",
    text: "Field units operate on static coordinates without live victim routing — positions age the moment they're spoken.",
  },
  {
    title: "Delayed alerts",
    text: "National meteorological warnings remain siloed from the citizens they are issued for, arriving late or never.",
  },
] as const;

export const DR_SOLUTIONS = [
  {
    title: "Dual-action emergency SOS",
    text: "A 600–1200 Hz Web Audio warble siren plus a locked hardware GPS beacon transmission from one button.",
  },
  {
    title: "Smart dispatch engine",
    text: "Proximity heuristics match incidents to responders by zone specialisation, workload, and duty status.",
  },
  {
    title: "Live hardware GPS radar",
    text: "Continuous watchPosition() streaming with OSRM turn-by-turn routing for every field unit.",
  },
  {
    title: "NDMA SACHET CAP sync",
    text: "Automated five-minute XML RSS ingestion cataloging live state-level alerts into the platform.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Key features — nine animated cards                                  */
/* ------------------------------------------------------------------ */

export interface DrFeature {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
  iconWrap: string;
  chip: string;
  glow: string;
}

export const DR_FEATURES: DrFeature[] = [
  {
    icon: Siren,
    title: "Emergency SOS Reporting",
    description:
      "One distress action fires both signals: a loud acoustic siren for people nearby and a silent locked GPS beacon for the response system.",
    tag: "Distress Signal",
    iconWrap: "bg-rose-100 text-rose-700",
    chip: "border-rose-200 bg-rose-50 text-rose-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(225,29,72,0.4)]",
  },
  {
    icon: MapPin,
    title: "GPS-Based Location Tracking",
    description:
      "Continuous watchPosition() streaming pins citizens and responders to the map, so every report carries live coordinates.",
    tag: "Geolocation",
    iconWrap: "bg-sky-100 text-sky-700",
    chip: "border-sky-200 bg-sky-50 text-sky-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(2,132,199,0.4)]",
  },
  {
    icon: Camera,
    title: "Photo & Video Evidence",
    description:
      "Geotagged camera capture attaches photos and video to incident reports — visual ground truth before anyone arrives on scene.",
    tag: "Evidence Capture",
    iconWrap: "bg-violet-100 text-violet-700",
    chip: "border-violet-200 bg-violet-50 text-violet-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(124,58,237,0.4)]",
  },
  {
    icon: Radar,
    title: "Real-Time Responder Tracking",
    description:
      "A live operations radar streams unit position, speed, heading, and battery state — citizens watch their responder approach.",
    tag: "Live Telemetry",
    iconWrap: "bg-amber-100 text-amber-700",
    chip: "border-amber-200 bg-amber-50 text-amber-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(217,119,6,0.4)]",
  },
  {
    icon: Network,
    title: "Smart Responder Assignment",
    description:
      "A proximity-aware dispatch engine pairs each incident with the nearest suitable unit by zone specialisation and duty status.",
    tag: "Smart Dispatch",
    iconWrap: "bg-teal-100 text-teal-700",
    chip: "border-teal-200 bg-teal-50 text-teal-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(15,118,110,0.4)]",
  },
  {
    icon: LayoutDashboard,
    title: "Centralized Admin Dashboard",
    description:
      "A mission-control command center: live sector radar, emergency broadcasts, responder task management, and incident telemetry in one screen.",
    tag: "Command Center",
    iconWrap: "bg-purple-100 text-purple-700",
    chip: "border-purple-200 bg-purple-50 text-purple-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(147,51,234,0.4)]",
  },
  {
    icon: Rss,
    title: "NDMA SACHET Alert Integration",
    description:
      "A scheduled service ingests the official NDMA SACHET CAP RSS feed every five minutes, cataloging state-level warnings automatically.",
    tag: "Official Feeds",
    iconWrap: "bg-cyan-100 text-cyan-700",
    chip: "border-cyan-200 bg-cyan-50 text-cyan-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(14,116,144,0.4)]",
  },
  {
    icon: ShieldCheck,
    title: "Role-Based Authentication",
    description:
      "Spring Security with JWT sessions separates citizen, responder, and admin capabilities — with a 6-digit step-up 2FA PIN for admin operations.",
    tag: "Spring Security",
    iconWrap: "bg-emerald-100 text-emerald-700",
    chip: "border-emerald-200 bg-emerald-50 text-emerald-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(5,150,105,0.4)]",
  },
  {
    icon: Smartphone,
    title: "Progressive Web App Support",
    description:
      "Installable on phones and desktops with offline-ready survival guidance — the portal launches fast on weak disaster-zone networks.",
    tag: "Installable PWA",
    iconWrap: "bg-blue-100 text-blue-700",
    chip: "border-blue-200 bg-blue-50 text-blue-700",
    glow: "group-hover:shadow-[0_24px_50px_-24px_rgba(37,99,235,0.4)]",
  },
];

/* ------------------------------------------------------------------ */
/* Technology stack — categorised                                      */
/* ------------------------------------------------------------------ */

export interface DrTechItem {
  name: string;
  note: string;
}

export interface DrTechCategory {
  icon: LucideIcon;
  name: string;
  role: string;
  items: DrTechItem[];
}

export const DR_TECH: DrTechCategory[] = [
  {
    icon: MonitorSmartphone,
    name: "Clients & Interface",
    role: "What people use in a crisis",
    items: [
      { name: "JavaScript", note: "Client-side interaction logic" },
      { name: "HTML", note: "Multi-role portal structure" },
      { name: "CSS", note: "Command-center interface styling" },
    ],
  },
  {
    icon: ShieldCheck,
    name: "Backend & Security",
    role: "APIs, sessions & safety",
    items: [
      { name: "Java 21", note: "Core service language (LTS)" },
      { name: "Spring Boot 3.4", note: "REST services & orchestration" },
      { name: "Spring Security", note: "Role-aware security filter chain" },
      { name: "JWT", note: "Stateless token authentication" },
    ],
  },
  {
    icon: Database,
    name: "Data & Persistence",
    role: "State for every incident",
    items: [{ name: "MySQL 8.0", note: "Relational store with HikariCP pooling" }],
  },
  {
    icon: MapPin,
    name: "Mapping & Routing",
    role: "The GIS backbone",
    items: [
      { name: "Leaflet GIS", note: "Interactive safety & operations maps" },
      { name: "OSRM", note: "Turn-by-turn field routing engine" },
    ],
  },
  {
    icon: Cloud,
    name: "Tooling & Deployment",
    role: "Build & operations",
    items: [
      { name: "Docker", note: "Containerised app + database stack" },
      { name: "Maven", note: "Build & dependency management" },
    ],
  },
];

/* ------------------------------------------------------------------ */
/* Screenshot gallery — real captures from the repository              */
/* ------------------------------------------------------------------ */

export interface DrGalleryItem {
  id: string;
  title: string;
  caption: string;
  src: string;
  alt: string;
}

export const DR_GALLERY: DrGalleryItem[] = [
  {
    id: "citizen-dashboard",
    title: "Citizen Safety Hub",
    caption:
      "Live NDMA warnings, official emergency call lines, and the one-tap distress signal — the citizen's first screen.",
    src: "/images/projects/disaster/citizen_dashboard_desktop_1440x900.png",
    alt: "Actual screenshot of the Citizen Safety Hub showing NDMA SACHET advisories, emergency call-line buttons, and the Transmit Emergency SOS action",
  },
  {
    id: "report-form",
    title: "Emergency Incident Reporting",
    caption:
      "Geotagged incident submission with disaster category, severity, GPS telemetry, and photo evidence — dispatched in real time.",
    src: "/images/projects/disaster/citizen_emergency_report_desktop_1440x900.png",
    alt: "Actual screenshot of the Submit Emergency Disaster Incident Report form with GPS coordinate acquisition and severity selection",
  },
  {
    id: "responder-gps",
    title: "Field GPS Navigation",
    caption:
      "The responder console: citizen SOS queue, photographic evidence, and OSRM-routed tactical dispatch radar.",
    src: "/images/projects/disaster/responder_field_gps_map_desktop_1440x900.png",
    alt: "Actual screenshot of the responder Live Rescue Operations console with pending civilian SOS requests and the field GPS navigation radar",
  },
  {
    id: "admin-dashboard",
    title: "Mission Control Overview",
    caption:
      "Command-level view of alerts, acknowledgements, resolved incidents, and ingested NDMA warnings — guarded by step-up 2FA.",
    src: "/images/projects/disaster/admin_dashboard_desktop_1440x900.png",
    alt: "Actual screenshot of the admin mission control dashboard with active emergency alert counters and response statistics",
  },
];

export const DR_GALLERY_NOTE =
  "Screenshots above are real application captures shipped with the project repository (docs/screenshots) — presented exactly as documented, with no marketing mockups substituted.";

/* ------------------------------------------------------------------ */
/* Project impact — design aims, honestly framed                       */
/* ------------------------------------------------------------------ */

export const DR_IMPACT = [
  {
    icon: Zap,
    title: "Faster emergency communication",
    text: "A single SOS action reaches the coordination system with location and evidence attached — no relay chains, no retyping of addresses.",
  },
  {
    icon: Eye,
    title: "Clearer incident visibility",
    text: "Every report lands on one live map with media, severity, and status — control rooms see the situation instead of reconstructing it by phone.",
  },
  {
    icon: Network,
    title: "Stronger citizen–responder coordination",
    text: "Smart assignment, live telemetry, and two-way status tracking keep citizens, field units, and administrators on the same picture.",
  },
] as const;

export const DR_IMPACT_NOTE =
  "Impact statements describe the platform's design goals — no deployment metrics or usage statistics are claimed.";

/* ------------------------------------------------------------------ */
/* Future scope                                                        */
/* ------------------------------------------------------------------ */

export const DR_ROADMAP = [
  {
    icon: BrainCircuit,
    title: "AI-based disaster prediction",
    text: "Model early-warning signals from live feeds and historical patterns so risk surfaces before citizen reports spike.",
  },
  {
    icon: ListChecks,
    title: "Intelligent emergency classification",
    text: "Automatically grade severity and category so the incident queue prioritises itself under load.",
  },
  {
    icon: Mic,
    title: "Multilingual voice reporting",
    text: "Hands-free, language-agnostic distress reporting for citizens who cannot type during an emergency.",
  },
  {
    icon: Boxes,
    title: "Satellite image analysis",
    text: "Cross-check ground reports against aerial imagery of affected areas to validate scale and spread.",
  },
  {
    icon: Database,
    title: "Automated resource allocation",
    text: "Plan rescue-team and supply distribution from live incident density across zones.",
  },
] as const;

/* ------------------------------------------------------------------ */
/* Footer CTA                                                          */
/* ------------------------------------------------------------------ */

export const DR_CTA = {
  title: "Walk through the coordination loop yourself",
  text: "The full source, setup guides, and architecture documentation live in the public repository. A live deployment will be linked here only once one exists.",
} as const;

export const DR_GITHUB_URL =
  "https://github.com/Matheeshkumar368/Integrated-Disaster-Reporting-and-Emergency-Response-System";
