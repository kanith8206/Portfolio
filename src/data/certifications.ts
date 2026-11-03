/**
 * Certifications data — only verified credentials.
 * NOTE: No fake certificate images or verification links are generated.
 * Add `credentialUrl` and `fileUrl` when the real documents/links are ready.
 */

export interface Certification {
  title: string;
  organisation: string;
  /** Abbreviation shown on the organisation badge */
  badge: string;
  /** Real credential verification URL — add when available */
  credentialUrl?: string;
  /** Path to certificate image/PDF in /public/certificates — add when available */
  fileUrl?: string;
}

export const certifications: Certification[] = [
  {
    title: "Full Stack Developer in Java",
    organisation: "Infosys Springboard",
    badge: "IS",
  },
  {
    title: "Big Data Analytics",
    organisation: "Future Skills Prime",
    badge: "FSP",
  },
  {
    title: "Generative AI in HR: Impact and Application of Gen AI HR Tools",
    organisation: "Coursera",
    badge: "C",
  },
  {
    title: "IoT and Digital Transformation",
    organisation: "NASSCOM",
    badge: "N",
  },
];
