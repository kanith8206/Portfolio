/**
 * Experience data — only verified entries. Dates stay "Not specified"
 * until confirmed rather than being invented.
 */

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  summary: string;
  responsibilities: string[];
  tags: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: "Machine Learning Intern",
    company: "Brainery Spot Technologies",
    period: "Dates not specified",
    summary:
      "Hands-on machine learning internship focused on building and evaluating predictive models.",
    responsibilities: [
      "Developed and evaluated Machine Learning models using Python and Scikit-learn for predictive analytics tasks.",
      "Evaluated model performance using Accuracy, Precision, Recall, and F1-Score.",
    ],
    tags: ["Python", "Scikit-learn", "Predictive Analytics", "Model Evaluation"],
  },
];

export interface EducationItem {
  title: string;
  institution: string;
  period: string;
  result: string;
  resultLabel: string;
  current?: boolean;
}

export const education: EducationItem[] = [
  {
    title: "B.Tech — Computer Science and Business Systems",
    institution: "V.S.B College of Engineering",
    period: "Expected Graduation: 2027",
    result: "CGPA: 7.68",
    resultLabel: "CGPA",
    current: true,
  },
  {
    title: "Higher Secondary Certificate (HSC)",
    institution: "Velammal Matric Higher Secondary School, Theni",
    period: "2023",
    result: "76.66%",
    resultLabel: "Score",
  },
];
