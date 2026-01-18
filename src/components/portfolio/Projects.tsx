import { Activity, Code2, ExternalLink, FileText, Github, Sparkles, Stethoscope } from 'lucide-react';
import { useState } from 'react';

const projects = [
  {
    title: "Healthcare AI & Telemedicine Ecosystem",
    description:
      "A comprehensive healthcare AI platform featuring a Llama 4 Scout-powered medical report analyzer, clinical chatbot with Llama 3.3 70B, geospatial hospital discovery using Leaflet.js, and QR-code based teleconsultation through Google Meet API integration.",
    icon: Stethoscope,
    color: "from-violet-500 to-purple-500",
    highlights: ["Llama 4 Scout (17B Vision)", "Llama 3.3 70B", "Leaflet.js", "Google Meet API"],
    features: [
      "Medical report analyzer with Vision AI",
      "Clinical chatbot for patient support",
      "Geospatial hospital discovery",
      "QR-code teleconsultation system",
    ],
    links: {
      github: "https://github.com/OS264/Intelligent_Healthcare_System",
      demo: "https://github.com/OS264/Intelligent_Healthcare_System/tree/main/Demo_Video",
      docs: "PASTE_HEALTHCARE_AI_DOCS_LINK_HERE",
    },
  },
  {
    title: "Disease Prediction Using Machine Learning",
    description:
      "An intelligent disease prediction system utilizing Random Forest and ensemble methods to analyze patient symptoms and predict potential diseases with 90%+ accuracy. Implements multi-algorithm comparison using Scikit-learn.",
    icon: Activity,
    color: "from-fuchsia-500 to-pink-500",
    highlights: ["Random Forest", "Scikit-learn", "90%+ Accuracy", "Ensemble Methods"],
    features: [
      "Patient symptom analysis engine",
      "Multi-algorithm comparison (RF, DT, NB)",
      "Decision Trees & Naïve Bayes implementation",
      "High accuracy disease predictions",
    ],
    links: {
      github: "https://github.com/OS264/neuro-diagnostics-app",
      demo: "neuro-diagnostics-app.vercel.app",
      docs: "PASTE_DISEASE_PREDICTION_DOCS_LINK_HERE",
    },
  },
];

const Projects = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="projects" className="min-h-screen py-20 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 mb-6">
            <Code2 className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-300">My Work</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent">
              Featured Projects
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Exploring the intersection of AI, healthcare, and full-stack development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.title}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-violet-500/10"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.2}s backwards`
              }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${project.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-start gap-4 mb-6">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${project.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                    <project.icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all duration-300">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 text-sm leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                {/* Tech Highlights */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.highlights.map((highlight, idx) => (
                    <span
                      key={highlight}
                      className="px-3 py-1.5 text-xs font-semibold bg-slate-800/80 text-violet-300 rounded-lg border border-slate-700 hover:border-violet-500/50 hover:bg-slate-800 transition-all duration-300"
                      style={{
                        animation: hoveredIndex === index ? `slideIn 0.3s ease-out ${idx * 0.1}s backwards` : 'none'
                      }}
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                {/* Key Features */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-4 h-4 text-fuchsia-400" />
                    <h4 className="text-sm font-semibold text-slate-300">Key Features</h4>
                  </div>
                  <ul className="space-y-2.5">
                    {project.features.map((feature, idx) => (
                      <li 
                        key={feature} 
                        className="flex items-start gap-3 text-sm text-slate-400 group/item hover:text-slate-300 transition-colors"
                      >
                        <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${project.color} mt-2 flex-shrink-0 group-hover/item:scale-150 transition-transform`} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3 pt-6 border-t border-slate-800">
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-slate-800/50 hover:bg-slate-700 border border-slate-700 hover:border-slate-600 rounded-lg text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 group/btn"
                  >
                    <Github className="w-4 h-4 group-hover/btn:rotate-12 transition-transform" />
                    GitHub
                  </a>
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r ${project.color} hover:opacity-90 rounded-lg text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg group/btn`}
                  >
                    <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                    Live Demo
                  </a>
                  <a
                    href={project.links.docs}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 bg-transparent hover:bg-slate-800/50 border border-transparent hover:border-slate-700 rounded-lg text-sm font-medium text-slate-400 hover:text-violet-400 transition-all duration-300 group/btn"
                  >
                    <FileText className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    Documentation
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Projects CTA */}
        <div className="text-center mt-12 opacity-0 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          <a
            href="https://github.com/OS264"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800/50 hover:bg-slate-700/50 border border-slate-700 hover:border-violet-500/50 rounded-xl text-sm font-medium text-slate-300 hover:text-white transition-all duration-300 group"
          >
            <Github className="w-5 h-5" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateX(-10px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Projects;
