/**
 * Skills data — categories and items exactly as provided.
 * NOTE: No proficiency percentages are invented; these represent
 * working familiarity, not expert-level claims.
 */

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core languages I think and build in.",
    items: ["C", "Python", "Java", "JavaScript"],
  },
  {
    id: "web",
    title: "Web Development",
    description: "Tools of the trade for building for the web.",
    items: ["HTML", "CSS", "React", "Angular"],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    description: "Libraries and platforms I work with on AI projects.",
    items: ["GitHub", "VS Code", "TensorFlow", "OpenCV", "NLP"],
  },
  {
    id: "soft",
    title: "Soft Skills",
    description: "How I work with people and projects.",
    items: ["Leadership", "Adaptability", "Teamwork", "Time Management"],
  },
];

/** Rotating strip of technologies for the marquee. */
export const marqueeSkills = [
  "Python",
  "JavaScript",
  "React",
  "Angular",
  "TensorFlow",
  "OpenCV",
  "NLP",
  "Java",
  "C",
  "HTML",
  "CSS",
  "GitHub",
];
