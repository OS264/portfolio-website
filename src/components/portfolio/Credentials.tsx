import { useState } from "react";
import SectionTitle from "@/components/ui/SectionTitle";

const skillGroups = [
  {
    title: "Languages and logic",
    skills: ["Python (advanced)", "Java", "C++", "Data structures", "Algorithms", "Agile methodologies", "System design"],
  },
  {
    title: "ML and AI",
    skills: [
      "Llama 3.3 70B",
      "Multimodal LLMs",
      "RAG systems",
      "Agentic AI",
      "Deep learning",
      "Neural networks",
      "Computer vision",
      "NLP",
      "Scikit-learn",
      "TensorFlow / PyTorch",
    ],
  },
  {
    title: "Full-stack",
    skills: ["React.js", "Flask (Python)", "Tailwind CSS", "RESTful APIs", "JavaScript (ES6+)", "HTML5 / CSS3", "Responsive UI"],
  },
  {
    title: "Data and infrastructure",
    skills: [
      "Pandas and NumPy",
      "Data cleaning",
      "SQL / NoSQL",
      "Feature engineering",
      "Git / GitHub",
      "Docker",
      "Vercel / cloud deployment",
      "Linux / Bash",
    ],
  },
];

// Only skills named in each project's own stack or description
const usedIn = [
  { title: "HealthAI Assistant", skills: ["Python (advanced)", "React.js", "Llama 3.3 70B", "Multimodal LLMs"] },
  { title: "Disease prediction", skills: ["Python (advanced)", "Scikit-learn"] },
  { title: "Ensemble learning paper", skills: ["Pandas and NumPy", "Scikit-learn"] },
];

const certifications = [
  { title: "IBM RAG and Agentic AI", issuer: "IBM", year: "2025" },
  { title: "AI Agent Developer", issuer: "Vanderbilt University", year: "2025" },
  { title: "Meta Full Stack Developer", issuer: "Meta", year: "2025" },
  { title: "Building AI Agents and Agentic Workflows", issuer: "IBM", year: "2025" },
  { title: "Microsoft Front-End Developer", issuer: "Microsoft", year: "2025" },
  { title: "Generative AI in Software Engineering", issuer: "Simplilearn", year: "2025" },
];

export default function Credentials({ id }: { id?: string }) {
  const [lens, setLens] = useState<number | null>(null);
  const lit = lens === null ? null : usedIn[lens].skills;

  return (
    <section id={id} className="overflow-x-clip py-24 md:py-40">
      <div className="container-page">
        <SectionTitle>Credentials</SectionTitle>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-x-10 gap-y-4 md:mt-20">
          <h3 className="text-3xl font-bold">Skills</h3>
          <div role="group" aria-label="Highlight skills used in" className="flex flex-wrap items-center gap-2">
            <span aria-hidden className="mr-1 text-haze">
              Highlight skills used in
            </span>
            {usedIn.map((item, i) => (
              <button
                key={item.title}
                type="button"
                aria-pressed={lens === i}
                onClick={() => setLens(lens === i ? null : i)}
                className="chip"
              >
                {item.title}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group) => (
            <div key={group.title}>
              <h4 className="text-haze">{group.title}</h4>
              <ul className="mt-3 space-y-2.5">
                {group.skills.map((skill) => {
                  const on = lit?.includes(skill);
                  return (
                    <li
                      key={skill}
                      className={`text-xl font-medium leading-snug transition-opacity duration-300 ${lit && !on ? "opacity-60" : ""}`}
                    >
                      <span
                        className="-mx-1.5 rounded bg-gradient-to-r from-signal to-signal bg-no-repeat px-1.5 py-0.5 transition-[background-size,color] duration-500 ease-out"
                        style={{ backgroundSize: on ? "100% 100%" : "0% 100%", color: on ? "#030611" : undefined }}
                      >
                        {skill}
                        {on && <span className="sr-only"> (used in {usedIn[lens!].title})</span>}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        <h3 className="mt-20 text-3xl font-bold md:mt-28">Certifications</h3>
        <ul className="mt-8 grid gap-x-16 gap-y-7 md:grid-cols-2">
          {certifications.map((cert) => (
            <li key={cert.title}>
              <p className="text-xl font-semibold leading-snug">{cert.title}</p>
              <p className="text-haze">
                {cert.issuer}, {cert.year}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
