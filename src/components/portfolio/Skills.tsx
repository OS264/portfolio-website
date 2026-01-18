import { Brain, Code2, Cpu, Database, Globe, Terminal } from 'lucide-react';
import { useState } from 'react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: Code2,
    skills: ["Python", "JavaScript", "HTML/CSS"],
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "AI & Machine Learning",
    icon: Brain,
    skills: [
      "Llama 4 Scout (17B Vision)",
      "Llama 3.3 70B",
      "Multimodal LLMs",
      "Agentic AI",
      "RAG Systems",
      "Prompt Engineering",
      "Clinical Entity Extraction",
      "Computer Vision",
      "Natural Language Processing"
    ],
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "ML Frameworks & Libraries",
    icon: Cpu,
    skills: [
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Random Forest",
      "Decision Trees",
      "Naïve Bayes",
      "TensorFlow/PyTorch"
    ],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Web Development",
    icon: Globe,
    skills: [
      "Flask",
      "REST APIs",
      "Full-Stack Development",
      "Responsive Design",
      "Frontend Development",
      "Backend Development"
    ],
    color: "from-emerald-500 to-green-500",
  },
  {
    title: "Data & APIs",
    icon: Database,
    skills: [
      "Data Preprocessing",
      "Data Cleaning & Normalization",
      "Dataset Management",
      "Google Meet API",
      "Overpass API",
      "API Integration"
    ],
    color: "from-orange-500 to-red-500",
  },
  
  {
    title: "Development Tools",
    icon: Terminal,
    skills: [
      "Git & Version Control",
      "QR Code Integration",
      "Payment Systems",
      "Model Optimization",
      "Workflow Automation"
    ],
    color: "from-indigo-500 to-purple-500",
  },
];

const Skills = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  return (
    <section id="skills" className="min-h-screen py-20 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 mb-6">
            <Cpu className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-300">Technical Expertise</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            A comprehensive toolkit for building intelligent AI-powered applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              onMouseEnter={() => setHoveredCategory(index)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="group bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-violet-500/10"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`
              }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`}></div>
              
              <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center gap-3 mb-5">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-10 group-hover:scale-110 transition-transform duration-300`}>
                    <category.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all duration-300">
                    {category.title}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 text-xs font-medium bg-slate-800/60 text-slate-300 rounded-lg border border-slate-700 hover:border-violet-500/50 hover:bg-slate-800 hover:text-white transition-all duration-300 cursor-default"
                      style={{
                        animation: hoveredCategory === index ? `slideIn 0.3s ease-out ${skillIndex * 0.05}s backwards` : 'none'
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 opacity-0 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-5 text-center hover:border-violet-500/50 transition-all duration-300">
            <div className="text-2xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-1">8</div>
            <div className="text-slate-400 text-xs">Skill Categories</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-5 text-center hover:border-fuchsia-500/50 transition-all duration-300">
            <div className="text-2xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent mb-1">50+</div>
            <div className="text-slate-400 text-xs">Technologies</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-5 text-center hover:border-blue-500/50 transition-all duration-300">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-1">AI/ML</div>
            <div className="text-slate-400 text-xs">Core Focus</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-5 text-center hover:border-emerald-500/50 transition-all duration-300">
            <div className="text-2xl font-bold bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent mb-1">Full-Stack</div>
            <div className="text-slate-400 text-xs">Development</div>
          </div>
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

export default Skills;
