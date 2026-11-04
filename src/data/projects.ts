/**
 * Projects data — single source of truth for the projects grid AND the
 * dedicated detail pages. To add a new project, copy the shape below,
 * fill in the fields, and it automatically gets a full detail page at
 * #/projects/<slug> built from the reusable template.
 *
 * HONESTY RULE: only claim what is verified. Missing info stays `undefined`
 * or "To be added" — placeholders are rendered gracefully by the template.
 */

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectLink {
  github?: string;
  demo?: string;
}

export interface ArchitectureLayer {
  /** Layer name, e.g. "Client Layer" */
  name: string;
  /** One-line responsibility of the layer */
  role: string;
  /** Components / responsibilities living in this layer */
  nodes: string[];
}

export interface ProjectArchitecture {
  /** Plain-language summary of how the system is structured */
  summary: string;
  /** Ordered top-to-bottom layer stack */
  layers: ArchitectureLayer[];
  /** Numbered end-to-end interaction flow */
  flow: string[];
}

export interface Project {
  slug: string;
  title: string;
  category: "AI" | "Full-Stack";
  shortDescription: string;
  thumbnail: string;
  thumbnailAlt: string;
  tags: string[];
  stack: string[];
  year: string; // use "To be added" when unknown
  status: string;
  overview: string;
  problem: string;
  solution: string;
  features: ProjectFeature[];
  /** High-level system architecture — rendered on the detail page as a diagram */
  architecture?: ProjectArchitecture;
  role: string[];
  challenges: string[];
  future: string[];
  links: ProjectLink;
}

export const projects: Project[] = [
  {
    slug: "smart-rescue",
    title: "Smart Rescue Coordination Platform",
    category: "Full-Stack",
    shortDescription:
      "A JavaScript-based disaster response platform designed to support emergency assistance through SOS alerts, multilingual accessibility, emergency notifications, and rescue coordination.",
    thumbnail: "/images/projects/smart-rescue.png",
    thumbnailAlt:
      "Abstract illustration of an emergency coordination network with connected location pins and alert signals",
    tags: ["JavaScript", "SOS Alerts", "Emergency Notifications", "Multilingual", "Rescue Coordination"],
    stack: ["JavaScript"],
    year: "To be added",
    status: "Academic / Personal Project",
    overview:
      "Smart Rescue Coordination Platform is a JavaScript-based disaster response platform built to support emergency assistance when it matters most. It brings SOS alerts, emergency notifications, multilingual accessibility, and rescue coordination together into one focused experience — so that asking for help and organising a response becomes faster and clearer.",
    problem:
      "During disasters and emergencies, people who need help often struggle to reach the right responders quickly. Communication is fragmented across channels, language barriers make it harder for affected people to raise an alert, and coordinating rescue efforts between multiple people and locations becomes slow and error-prone — precisely when every second counts.",
    solution:
      "A single, accessible coordination platform built with JavaScript: anyone in distress can raise an SOS alert through a simple flow, emergency notifications keep everyone involved informed, and rescue coordination tools help helpers organise their response. Multilingual accessibility ensures that language is never a barrier between a person and the help they need.",
    features: [
      {
        title: "SOS Alerts",
        description:
          "A streamlined alert flow that lets a person in an emergency signal for help quickly, without navigating complicated screens.",
      },
      {
        title: "Emergency Notifications",
        description:
          "Timely notifications keep responders and people involved aware of new alerts, updates, and coordination activity.",
      },
      {
        title: "Rescue Coordination",
        description:
          "Tools that help organise rescue efforts, so assistance can be planned, shared, and tracked among responders.",
      },
      {
        title: "Multilingual Accessibility",
        description:
          "Support for multiple languages, making the platform usable by people from different linguistic backgrounds in a crisis.",
      },
    ],
    architecture: {
      summary:
        "The platform follows a three-tier JavaScript architecture: a lightweight client where people raise and follow alerts, an application layer that validates, classifies and dispatches them, and a data layer that keeps every alert and coordination status consistent for everyone involved.",
      layers: [
        {
          name: "Client Layer",
          role: "What people use in an emergency",
          nodes: [
            "SOS Alert Flow",
            "Multilingual Interface",
            "Notification Center",
            "Coordination Dashboard",
          ],
        },
        {
          name: "Application Layer",
          role: "Alerting & coordination logic",
          nodes: [
            "SOS Validation",
            "Urgency Classification",
            "Notification Dispatch",
            "Responder Assignment",
            "Status Tracking",
          ],
        },
        {
          name: "Data Layer",
          role: "State for alerts, people & responses",
          nodes: [
            "Alert Records",
            "User & Language Profiles",
            "Response Status",
            "Notification Queue",
          ],
        },
      ],
      flow: [
        "A person in distress raises an SOS through the guided alert flow.",
        "The request is validated and stored together with the sender's language preference.",
        "The alert is classified by urgency so critical cases surface first.",
        "Emergency notifications fan out to available responders.",
        "Responders coordinate, assign and update the rescue status.",
        "Live status keeps every party informed until the alert is resolved.",
      ],
    },
    role: [
      "Designed and developed the platform's core emergency assistance flows — SOS alerts, emergency notifications, multilingual access, and rescue coordination.",
      "Built the platform using JavaScript with a focus on simplicity and speed under high-pressure scenarios.",
    ],
    challenges: [
      "Designing alert flows that stay simple and fast for users acting under stress and time pressure.",
      "Supporting multiple languages without complicating the core emergency interface.",
      "Keeping emergency notifications clear and reliable so that critical information is never lost in noise.",
    ],
    future: [
      "Location-aware rescue coordination to route help more precisely.",
      "Offline-friendly access for low-connectivity disaster zones.",
      "Integration pathways with official emergency services and helplines.",
    ],
    links: {},
  },
  {
    slug: "paz-ai-anxiety-assistant",
    title: "Paz — AI Anxiety Assistant",
    category: "AI",
    shortDescription:
      "An AI Anxiety Assistant platform designed with a responsive interface, multilingual support, and improved accessibility.",
    thumbnail: "/images/projects/paz-ai.png",
    thumbnailAlt:
      "Abstract illustration of a calm AI companion surrounded by soft chat bubbles and supportive shapes",
    tags: ["AI", "Mental Wellness", "Multilingual", "Responsive Design", "Accessibility"],
    stack: ["AI", "Responsive Web"],
    year: "To be added",
    status: "Academic / Personal Project",
    overview:
      "Paz is an AI Anxiety Assistant designed to be a calm, supportive companion for people dealing with anxiety. It combines an AI-assisted experience with a responsive interface, multilingual support, and improved accessibility — so that reaching for support feels approachable, on any device, in the language a person is comfortable with.",
    problem:
      "Anxiety is deeply personal, and support isn't always available at the moment it's needed. Many existing tools are difficult to use, available in only one language, or inaccessible to people with different abilities and devices — exactly when simplicity, comfort, and inclusiveness matter the most.",
    solution:
      "A responsive, multilingual AI assistant built with accessibility at its core: a calming, easy-to-use interface that adapts to any screen size and supports multiple languages, making AI-assisted anxiety support approachable for a wider range of people.",
    features: [
      {
        title: "AI-Assisted Support",
        description:
          "An AI-driven assistant experience designed to respond calmly and helpfully to people experiencing anxiety.",
      },
      {
        title: "Responsive Interface",
        description:
          "A layout that adapts smoothly across phones, tablets, and desktops, so support is reachable from any device.",
      },
      {
        title: "Multilingual Support",
        description:
          "Multiple language support lowers the barrier for users who are more comfortable expressing themselves in their own language.",
      },
      {
        title: "Improved Accessibility",
        description:
          "Inclusive design decisions that make the platform easier to use for people with diverse needs.",
      },
    ],
    architecture: {
      summary:
        "Paz is structured as a calm pipeline: an accessible, multilingual front end where conversations happen; an AI service layer that shapes supportive responses under strict guardrails; and a data layer that preserves session context, language, and preferences.",
      layers: [
        {
          name: "Experience Layer",
          role: "Where conversations happen",
          nodes: [
            "Conversational Chat UI",
            "Responsive Layouts",
            "Multilingual Interface",
            "Accessible Components",
          ],
        },
        {
          name: "AI Service Layer",
          role: "Supportive, guard-railed intelligence",
          nodes: [
            "Conversational AI Engine",
            "Response Guardrails",
            "Sentiment Awareness",
            "Supportive Technique Library",
          ],
        },
        {
          name: "Data Layer",
          role: "Context, preferences & resources",
          nodes: [
            "Session Context",
            "User Preferences",
            "Language Packs",
            "Wellbeing Resources",
          ],
        },
      ],
      flow: [
        "The user opens a conversation in the language they are most comfortable with.",
        "Each message is analysed for context and emotional tone.",
        "The AI engine composes a calm, supportive, non-clinical reply.",
        "Response guardrails keep the guidance safe and consistent.",
        "Session context is preserved so the conversation stays coherent over time.",
      ],
    },
    role: [
      "Designed and built the responsive, accessible interface of the assistant platform.",
      "Integrated the AI-assisted experience with multilingual support and accessibility improvements.",
    ],
    challenges: [
      "Designing an interface that feels calm and supportive rather than clinical or overwhelming.",
      "Balancing AI-driven interaction with clarity, simplicity, and user comfort.",
      "Learning how accessibility and multilingual requirements reshape everyday UI decisions.",
    ],
    future: [
      "Guided breathing and grounding exercises within the assistant.",
      "Anonymous journaling and mood reflection features.",
      "Clear human escalation paths for users in crisis situations.",
    ],
    links: {},
  },
];

export const projectCategories = ["All", "AI", "Full-Stack"] as const;
export type ProjectCategory = (typeof projectCategories)[number];

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project | undefined {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return undefined;
  return projects[(idx + 1) % projects.length];
}
