"use client";

import { About } from "../About";
import { Certifications } from "../Certifications";
import { Contact } from "../Contact";
import { Education } from "../Education";
import { Experience } from "../Experience";
import { Hero } from "../Hero";
import { Projects } from "../Projects";
import { Skills } from "../Skills";

/**
 * The home page is a single scrolling composition of sections.
 * Section ids: hero, about, skills, projects, experience, education, certifications, contact
 */
export function HomeView() {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
    </div>
  );
}
