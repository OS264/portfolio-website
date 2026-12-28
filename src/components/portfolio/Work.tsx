import SectionTitle from "@/components/ui/SectionTitle";

type Project = {
  title: string;
  description: string;
  stack: string[];
  source: string;
  demo: { href: string; label: string };
};

const projects: Project[] = [
  {
    title: "HealthAI Assistant",
    description:
      "A full-stack healthcare platform for early-stage patient care. It combines multimodal AI, predictive diagnostics, a map of nearby care and automated teleconsultation booking in one app.",
    stack: ["React", "Python", "Llama 4 Scout", "Llama 3.3 70B", "Leaflet.js", "Google Meet API"],
    source: "https://github.com/OS264/Intelligent_Healthcare_System",
    demo: {
      href: "https://github.com/OS264/Intelligent_Healthcare_System/tree/main/Demo_Video",
      label: "Demo video",
    },
  },
  {
    title: "Disease prediction using machine learning",
    description:
      "Predicts likely diseases from patient symptoms with Random Forest and ensemble methods, built with Scikit-learn and compared across several algorithms.",
    stack: ["Python", "Scikit-learn", "Random Forest", "Ensemble methods"],
    source: "https://github.com/OS264/neuro-diagnostics-app",
    demo: { href: "https://neuro-diagnostics-app.vercel.app/", label: "Live demo" },
  },
];

export default function Work({ id }: { id?: string }) {
  return (
    <section id={id} className="min-h-[100svh] overflow-x-clip py-24 md:py-40">
      <div className="container-page">
        <SectionTitle>Projects</SectionTitle>

        <div className="mt-12 grid gap-x-16 gap-y-16 md:mt-20 lg:grid-cols-2">
          {projects.map((project) => (
            <article key={project.title}>
              <h3 className="text-balance text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-[1.1]">
                {project.title}
              </h3>
              <p className="mt-4 max-w-[52ch] text-pretty text-lg">{project.description}</p>
              <p className="mt-4 max-w-[52ch] text-haze">Built with {project.stack.join(", ")}.</p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
                <a
                  href={project.demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.demo.label}: ${project.title}`}
                  className="btn"
                >
                  {project.demo.label}
                </a>
                <a
                  href={project.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Source code: ${project.title}`}
                  className="link"
                >
                  Source code
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
