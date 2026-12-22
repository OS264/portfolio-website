import { Reveal, SectionHeading } from "@/components/ui/Reveal";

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

const certifications = [
  { title: "IBM RAG and Agentic AI", issuer: "IBM", year: "2025" },
  { title: "AI Agent Developer", issuer: "Vanderbilt University", year: "2025" },
  { title: "Meta Full Stack Developer", issuer: "Meta", year: "2025" },
  { title: "Building AI Agents and Agentic Workflows", issuer: "IBM", year: "2025" },
  { title: "Microsoft Front-End Developer", issuer: "Microsoft", year: "2025" },
  { title: "Generative AI in Software Engineering", issuer: "Simplilearn", year: "2025" },
];

export default function Credentials({ id }: { id?: string }) {
  return (
    <section id={id} className="section">
      <div className="container-page section-grid">
        <SectionHeading
          title="Credentials"
          meta={`${certifications.length} certifications`}
        />

        <div className="min-w-0 space-y-20">
          {/* Skills */}
          <div>
            <Reveal>
              <h3 className="text-sm font-medium text-bone">Skills</h3>
            </Reveal>
            <div className="mt-6 grid gap-x-8 gap-y-10 border-t border-line/[0.08] pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {skillGroups.map((group, i) => (
                <Reveal key={group.title} delay={i * 60}>
                  <h4 className="text-[13px] text-muted">{group.title}</h4>
                  <ul className="mt-4 space-y-2">
                    {group.skills.map((skill) => (
                      <li key={skill} className="text-sm leading-5 text-sub">
                        {skill}
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <Reveal>
              <h3 className="text-sm font-medium text-bone">Certifications</h3>
            </Reveal>
            <ul className="mt-6 divide-y divide-line/[0.08] border-y border-line/[0.08]">
              {certifications.map((cert, i) => (
                <li key={cert.title}>
                  <Reveal delay={i * 50}>
                    <div className="grid grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 py-4 sm:grid-cols-[1fr_180px_48px]">
                      <span className="text-[15px] text-bone">{cert.title}</span>
                      <span className="order-3 col-span-2 text-[13px] text-muted sm:order-none sm:col-span-1">
                        {cert.issuer}
                      </span>
                      <span className="text-right font-mono text-xs tabular-nums text-muted">{cert.year}</span>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
