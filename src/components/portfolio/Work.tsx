import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "HealthAI Assistant",
    description:
      "A full-stack healthcare platform for early-stage patient care. It combines multimodal AI, predictive diagnostics, a map of nearby care and automated teleconsultation booking in one app.",
    stack: ["React", "Python", "Llama 4 Scout", "Llama 3.3 70B", "Leaflet.js", "Google Meet API"],
    links: {
      github: "https://github.com/OS264/Intelligent_Healthcare_System",
      demo: "https://github.com/OS264/Intelligent_Healthcare_System/tree/main/Demo_Video",
      demoLabel: "Demo video",
    },
  },
  {
    title: "Disease prediction using machine learning",
    description:
      "Predicts likely diseases from patient symptoms with Random Forest and ensemble methods, built with Scikit-learn and compared across several algorithms.",
    stack: ["Python", "Scikit-learn", "Random Forest", "Ensemble methods"],
    links: {
      github: "https://github.com/OS264/neuro-diagnostics-app",
      demo: "https://neuro-diagnostics-app.vercel.app/",
      demoLabel: "Live demo",
    },
  },
];

export default function Work({ id }: { id?: string }) {
  return (
    <section id={id} className="section">
      <div className="container-page section-grid">
        <SectionHeading title="Projects" meta={`${projects.length} selected`} />

        <ol className="divide-y divide-line/[0.08] border-y border-line/[0.08]">
          {projects.map((project, i) => (
            <li key={project.title}>
              <Reveal delay={i * 80}>
                <article className="group relative grid gap-4 py-8 sm:grid-cols-[48px_1fr] md:py-10">
                  <span
                    aria-hidden
                    className="absolute -left-4 top-8 hidden h-[calc(100%-64px)] w-px origin-top scale-y-0 bg-vermillion transition-transform duration-500 ease-out group-hover:scale-y-100 md:top-10 md:block md:h-[calc(100%-80px)]"
                  />
                  <span className="ref pt-1.5">[{i + 1}]</span>
                  <div className="min-w-0">
                    <h3 className="text-xl font-medium leading-snug text-bone">{project.title}</h3>
                    <p className="mt-3 max-w-[60ch] text-[15px] leading-[1.65] text-sub text-pretty">
                      {project.description}
                    </p>
                    <p className="mt-4 font-mono text-xs leading-5 text-muted">{project.stack.join(" · ")}</p>
                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                      <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="group/l link">
                        <Github className="h-4 w-4" strokeWidth={1.5} />
                        Source
                      </a>
                      <a href={project.links.demo} target="_blank" rel="noopener noreferrer" className="group/l link">
                        {project.links.demoLabel}
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform duration-150 ease-out group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5"
                          strokeWidth={1.5}
                        />
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
