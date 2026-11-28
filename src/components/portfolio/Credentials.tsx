import { Reveal } from "@/components/ui/Reveal";
import { ExternalLink } from "lucide-react";

const skillGroups = [
  {
    title: "Languages & logic",
    skills: [
      "Python (Advanced)",
      "Java",
      "C++",
      "Data Structures",
      "Algorithms",
      "Agile Methodologies",
      "System Design",
    ],
  },
  {
    title: "ML & AI",
    skills: [
      "Llama 3.3 70B",
      "Multimodal LLMs",
      "RAG Systems",
      "Agentic AI",
      "Deep Learning",
      "Neural Networks",
      "Computer Vision",
      "NLP",
      "Scikit-learn",
      "TensorFlow / PyTorch",
    ],
  },
  {
    title: "Full-stack",
    skills: [
      "React.js",
      "Flask (Python)",
      "Tailwind CSS",
      "RESTful APIs",
      "JavaScript (ES6+)",
      "HTML5 / CSS3",
      "Responsive UI",
    ],
  },
  {
    title: "Data & infrastructure",
    skills: [
      "Pandas & NumPy",
      "Data Cleaning",
      "SQL / NoSQL",
      "Feature Engineering",
      "Git / GitHub",
      "Docker",
      "Vercel / Cloud Deployment",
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
      <div className="section-inner">
        <div className="section-head">
          <div className="eyebrow">Credentials</div>
          <Reveal>
            <h2 className="h2 font-display">Skills & certifications</h2>
          </Reveal>
        </div>

        <div className="space-y-16">
          {/* Skills */}
          <div>
            <Reveal>
              <h3 className="text-xl font-bold mb-6">Skills</h3>
            </Reveal>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {skillGroups.map((group, i) => (
                <div key={group.title} className="card">
                  <Reveal>
                    <h4 className="text-sm font-bold mb-3 tracking-wide">{group.title}</h4>
                    <p className="text-sm text-muted leading-relaxed break-words">
                      {group.skills.join(" · ")}
                    </p>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div>
            <Reveal>
              <h3 className="text-xl font-bold mb-6">Certifications</h3>
            </Reveal>
            <div className="space-y-4">
              {certifications.map((cert, i) => (
                <div
                  key={i}
                  className="card flex flex-col md:flex-row items-start justify-between gap-4"
                >
                  <Reveal>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold">{cert.title}</div>
                      <div className="flex items-center gap-2 text-xs text-muted mt-1">
                        <span>{cert.issuer}</span>
                      </div>
                    </div>
                    <a
                      href="#"
                      className="text-xs font-medium text-vermillion hover:text-vermillion/90 underline-offset-2"
                    >
                      Verify <ExternalLink className="w-3 h-3 inline shrink-0" />
                    </a>
                  </Reveal>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
