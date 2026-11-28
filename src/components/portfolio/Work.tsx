import { Reveal } from "@/components/ui/Reveal";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    number: "01",
    title: "HealthAI Assistant",
    description:
      "HealthAI Assistant is a full-stack, AI-powered healthcare ecosystem designed to streamline early-stage patient care by combining multimodal AI, predictive diagnostics, geospatial intelligence, and automated teleconsultation workflows into a single production-grade platform.",
    stack: "React · Python · Llama 4 Scout · Llama 3.3 70B · Leaflet.js · Google Meet API",
    links: {
      github: "https://github.com/OS264/Intelligent_Healthcare_System",
      demo: "https://github.com/OS264/Intelligent_Healthcare_System/tree/main/Demo_Video",
    },
  },
  {
    number: "02",
    title: "Disease Prediction Using Machine Learning",
    description:
      "A disease prediction system using Random Forest and ensemble methods to analyze patient symptoms, built with Scikit-learn and compared across multiple algorithms.",
    stack: "Python · Scikit-learn · Random Forest · Ensemble Methods",
    links: {
      github: "https://github.com/OS264/neuro-diagnostics-app",
      demo: "https://neuro-diagnostics-app.vercel.app/",
    },
  },
];

export default function Work({ id }: { id?: string }) {
  return (
    <section id={id} className="section">
      <div className="section-inner">
        <div className="section-head">
          <div className="eyebrow">Selected projects</div>
          <Reveal>
            <h2 className="h2 font-display">Projects</h2>
          </Reveal>
        </div>

        <div className="space-y-12">
          {projects.map((project) => (
            <div key={project.number} className="card">
              <Reveal>
                <div className="flex flex-col lg:flex-row gap-6 lg:gap-8 items-start">
                  <div className="min-w-0">
                    <span className="clay-inset inline-block px-3 py-1 text-xs font-semibold text-vermillion">
                      {project.number}
                    </span>
                    <h3 className="mt-2 text-xl font-bold tracking-tight">{project.title}</h3>
                    <p className="mt-2 text-muted text-sm leading-relaxed">
                      {project.description}
                    </p>
                    <p className="mt-3 text-xs text-muted tracking-wide break-all">
                      {project.stack}
                    </p>
                  </div>
                  <div className="flex flex-col gap-3 w-full lg:w-auto min-w-[140px]">
                    <a
                      href={project.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      <Github className="w-4 h-4 shrink-0" /> View on GitHub
                    </a>
                    <a
                      href={project.links.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link"
                    >
                      <ExternalLink className="w-4 h-4 shrink-0" /> Live demo
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
