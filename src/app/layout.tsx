import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk, Great_Vibes } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "M. Kishore Kanitkan — AI & Full-Stack Developer",
    template: "%s — Kishore Kanitkan",
  },
  description:
    "Portfolio of M. Kishore Kanitkan, an AI & Full-Stack Developer and final-year B.Tech student in Computer Science and Business Systems at V.S.B College of Engineering. Building intelligent solutions through technology.",
  keywords: [
    "Kishore Kanitkan",
    "AI Developer",
    "Full-Stack Developer",
    "Machine Learning",
    "Portfolio",
    "Computer Science and Business Systems",
    "V.S.B College of Engineering",
  ],
  authors: [{ name: "M. Kishore Kanitkan" }],
  creator: "M. Kishore Kanitkan",
  icons: {
    icon: "/kk-icon.svg",
  },
  openGraph: {
    title: "M. Kishore Kanitkan — AI & Full-Stack Developer",
    description:
      "Building intelligent solutions through technology. AI, Machine Learning and Full-Stack Development portfolio.",
    siteName: "Kishore Kanitkan — Portfolio",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "M. Kishore Kanitkan — AI & Full-Stack Developer",
    description:
      "Building intelligent solutions through technology. AI, Machine Learning and Full-Stack Development portfolio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#faf9f7",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${greatVibes.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}
