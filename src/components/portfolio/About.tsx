"use client";

import { Compass, Heart, Lightbulb, MapPin, Rocket, Target } from "lucide-react";
import { aboutIntro, profile } from "@/data/profile";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const INTERESTS = ["Artificial Intelligence", "Machine Learning", "Full-Stack Development"];

const APPROACH = [
  {
    Icon: Lightbulb,
    title: "Analytical thinking",
    description: "Breaking problems down before reaching for the keyboard.",
  },
  {
    Icon: Compass,
    title: "Creative problem-solving",
    description: "Exploring different angles until something practical clicks.",
  },
  {
    Icon: Target,
    title: "Practical applications",
    description: "Preferring working software that addresses real-world challenges.",
  },
];

export function About() {
  return (
    <section id="about" aria-label="About me" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="About Me"
          title={
            <>
              Curious mind, <span className="text-primary">practical builder.</span>
            </>
          }
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left: intro + facts card */}
          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-lg leading-relaxed text-foreground/90 md:text-xl">
                {aboutIntro}
              </p>
            </Reveal>

            <Reveal delay={0.1} className="mt-8">
              <ul className="flex flex-wrap gap-2" aria-label="Professional interests">
                {INTERESTS.map((interest) => (
                  <li
                    key={interest}
                    className="rounded-full border border-primary/20 bg-accent px-4 py-1.5 text-sm font-medium text-accent-foreground"
                  >
                    {interest}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.16} className="mt-8">
              <blockquote className="relative rounded-2xl border border-border bg-muted/60 p-6 pl-7">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-6 bottom-6 w-1 rounded-full bg-primary"
                />
                <p className="text-[0.95rem] leading-relaxed text-foreground/85">
                  My goal ahead: to keep learning relentlessly and build meaningful
                  technology products that make a real difference for real people.
                </p>
                <footer className="mt-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                  <Rocket className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                  Future aspiration
                </footer>
              </blockquote>
            </Reveal>
          </div>

          {/* Right: quick facts card */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <aside
              aria-label="Quick facts"
              className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_24px_60px_-32px_rgba(28,25,23,0.28)] sm:p-8"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-violet-200/40 blur-2xl"
              />
              <div className="flex items-center gap-4">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.fullName}`}
                  width={684}
                  height={800}
                  className="h-16 w-16 shrink-0 rounded-2xl border border-primary/25 object-cover object-[center_28%]"
                />
                <div>
                  <h3 className="font-display text-lg font-bold text-foreground">
                    {profile.fullName}
                  </h3>
                  <p className="text-sm text-muted-foreground">{profile.role}</p>
                  <p className="mt-1 inline-flex items-center gap-1 text-xs text-muted-foreground">
                    <MapPin className="h-3 w-3" aria-hidden="true" />
                    {profile.location}
                  </p>
                </div>
              </div>

              <dl className="mt-7 space-y-4 border-t border-border pt-6 text-sm">
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Heart className="h-4 w-4 text-primary" aria-hidden="true" />
                    Currently
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    Final-year B.Tech student
                    <span className="block text-xs font-normal text-muted-foreground">
                      CS &amp; Business Systems
                    </span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Compass className="h-4 w-4 text-primary" aria-hidden="true" />
                    Learning
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    AI, ML &amp; emerging tech
                    <span className="block text-xs font-normal text-muted-foreground">
                      always exploring
                    </span>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <dt className="flex items-center gap-2 text-muted-foreground">
                    <Target className="h-4 w-4 text-primary" aria-hidden="true" />
                    Building
                  </dt>
                  <dd className="text-right font-medium text-foreground">
                    Projects with purpose
                    <span className="block text-xs font-normal text-muted-foreground">
                      see them below ↓
                    </span>
                  </dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>

        {/* Approach row */}
        <div className="mt-12 grid gap-4 sm:grid-cols-3 md:mt-16">
          {APPROACH.map(({ Icon, title, description }, i) => (
            <Reveal key={title} delay={0.08 * i}>
              <div className="group h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_20px_44px_-24px_rgba(124,58,237,0.35)]">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary transition-transform group-hover:scale-110">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-display text-base font-semibold text-foreground">
                  {title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
