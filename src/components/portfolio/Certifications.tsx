import { Award, CheckCircle, Code, Cpu, ExternalLink, Globe, GraduationCap, ShieldCheck, Zap } from 'lucide-react';
import { useState } from 'react';

const certifications = [
  {
    title: "IBM RAG and Agentic AI",
    issuer: "IBM",
    date: "2025",
    credential: "https://coursera.org/share/611445c0acc0fce597be80ce3635e201",
    icon: Cpu,
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "AI Agent Developer",
    issuer: "Vanderbilt University",
    date: "2025",
    credential: "https://coursera.org/share/d7bf4324c4c0c262e34a423a7119be12",
    icon: Zap,
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Meta Full Stack Developer",
    issuer: "Meta",
    date: "2025",
    credential: "https://coursera.org/share/8259f312528370976b4e21d77e5ecc69",
    icon: Code,
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Building AI Agents and Agentic Workflows",
    issuer: "IBM",
    date: "2025",
    credential: "https://coursera.org/share/566a90ebc39fbd69e4362519d488b24a",
    icon: ShieldCheck,
    color: "from-orange-500 to-red-500"
  },
  {
    title: "Microsoft Front-End Developer",
    issuer: "Microsoft",
    date: "2025",
    credential: "https://coursera.org/share/8a3b3345d86a7f96142317a0144f215d",
    icon: GraduationCap,
    color: "from-violet-500 to-fuchsia-500"
  },
  {
    title: "Generative AI in Software Engineering",
    issuer: "Simplilearn",
    date: "2025",
    credential: "https://coursera.org/share/7f3677cfc919906315a97cd6b4c8f77b",
    icon: Globe,
    color: "from-indigo-500 to-blue-500"
  },
];

const Certifications = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="certifications" className="min-h-screen py-20 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 mb-6">
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300 uppercase tracking-wider">Professional Credentials</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-purple-200 to-cyan-200 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Validated expertise in AI, Machine Learning, and Full-Stack Development
          </p>
        </div>

        {/* Certifications Grid - Updated to handle 6 items effectively */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.credential}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-purple-500/10"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`
              }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon replacement for emojis */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${cert.color} bg-opacity-10 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <cert.icon className="w-8 h-8 text-white" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 min-h-[3.5rem] group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-cyan-400 transition-all duration-300">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center gap-2 mb-6">
                  <CheckCircle className="w-5 h-5 text-emerald-400" />
                  <p className="text-base text-slate-400">{cert.issuer}</p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-5 border-t border-slate-800/50">
                  <span className="text-sm font-semibold text-slate-500">{cert.date}</span>
                  <div className="flex items-center gap-2 text-purple-400 font-medium text-sm group-hover:translate-x-1 transition-transform">
                    Verify <ExternalLink className="w-4 h-4" />
                  </div>
                </div>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                style={{
                  background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.05) 50%, transparent 70%)',
                  backgroundSize: '200% 200%',
                  animation: hoveredIndex === index ? 'shine 2s ease-in-out' : 'none'
                }}
              ></div>
            </a>
          ))}
        </div>

        {/* Footer note */}
        <div className="text-center mt-16 opacity-0 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <p className="text-slate-500 text-sm font-medium tracking-wide">
            CLICK TO VIEW OFFICIAL VERIFICATION
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shine {
          0% { background-position: -200% -200%; }
          100% { background-position: 200% 200%; }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Certifications;