import { Brain, Cloud, Cpu, Database, Globe, Sparkles, Terminal } from 'lucide-react';
import { useState } from 'react';

const skillCategories = [
  {
    title: "AI & Large Language Models",
    icon: Brain,
    skills: ["Llama 4 Scout (17B Vision)", "Llama 3.3 70B", "Multimodal LLMs", "Agentic AI", "RAG Systems", "Prompt Engineering", "Deep Learning", "Neural Networks"],
    color: "from-violet-500 to-purple-500",
  },
  {
    title: "Machine Learning Core",
    icon: Cpu,
    skills: ["Scikit-learn", "TensorFlow/PyTorch", "Computer Vision", "NLP", "Random Forest", "XGBoost", "Clinical Entity Extraction", "Time Series"],
    color: "from-fuchsia-500 to-pink-500",
  },
  {
    title: "Full-Stack Development",
    icon: Globe,
    skills: ["React.js", "Flask (Python)", "Tailwind CSS", "RESTful APIs", "JavaScript (ES6+)", "HTML5/CSS3", "Responsive UI/UX"],
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Data Engineering",
    icon: Database,
    skills: ["Pandas & NumPy", "Data Cleaning", "Normalization", "SQL / NoSQL", "Feature Engineering", "API Integration (Meet/Overpass)"],
    color: "from-emerald-500 to-green-500",
  },
  {
    title: "Infrastructure & Cloud",
    icon: Cloud,
    skills: ["Git/GitHub", "Docker", "Model Optimization", "Vercel/Cloud Deployment", "Workflow Automation", "Linux/Bash"],
    color: "from-orange-500 to-red-500",
  },
  {
    title: "Programming & Logic",
    icon: Terminal,
    skills: ["Python (Advanced)", "Java", "C++", "Data Structures", "Algorithms", "Agile Methodologies", "System Design"],
    color: "from-indigo-500 to-purple-500",
  },
];

const Skills = () => {
  const [hoveredCategory, setHoveredCategory] = useState(null);

  return (
    <section id="skills" className="relative min-h-screen py-20 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Animated background elements (Consistent with Hero) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1.5s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header - Styled like Hero Badge/Heading */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 mb-8">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-300 uppercase tracking-wider">Technical Expertise</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent inline-block animate-gradient">
              Skills & Technologies
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Bridging the gap between robust software architecture and cutting-edge artificial intelligence.
          </p>
        </div>

        {/* Skills Grid - Maintaining Card Design */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              onMouseEnter={() => setHoveredCategory(index)}
              onMouseLeave={() => setHoveredCategory(null)}
              className="group bg-slate-800/40 backdrop-blur-sm border border-slate-700 rounded-xl p-6 transition-all duration-300 hover:scale-[1.03] hover:border-violet-500/50 hover:bg-slate-800/60"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`
              }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color} bg-opacity-20 group-hover:scale-110 transition-transform duration-300`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-medium bg-slate-900/50 text-slate-300 rounded-lg border border-slate-800 group-hover:border-slate-700 hover:border-violet-500/50 hover:text-white transition-all duration-300 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Summary Stats - Matching Hero Style */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto mt-16 opacity-0 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          {[
            { label: 'Domains', val: '6', color: 'from-violet-400 to-purple-400' },
            { label: 'Technologies', val: '40+', color: 'from-fuchsia-400 to-pink-400' },
            { label: 'Core Focus', val: 'AI/ML', color: 'from-blue-400 to-cyan-400' },
            { label: 'Development', val: 'Full-Stack', color: 'from-emerald-400 to-green-400' }
          ].map((stat, i) => (
            <div key={i} className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-5 text-center hover:border-slate-700 transition-all duration-300">
              <div className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>{stat.val}</div>
              <div className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
        .animate-gradient { background-size: 200% 200%; animation: gradient 3s ease infinite; }
      `}</style>
    </section>
  );
};

export default Skills;