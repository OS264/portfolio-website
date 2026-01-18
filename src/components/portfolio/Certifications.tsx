import { Award, CheckCircle, ExternalLink } from 'lucide-react';
import { useState } from 'react';

const certifications = [
  {
    title: "IBM RAG and Agentic AI",
    issuer: "IBM",
    date: "2025",
    credential: "https://coursera.org/share/611445c0acc0fce597be80ce3635e201",
    icon: "🤖",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "AI Agent Developer",
    issuer: "Vanderbilt University",
    date: "2025",
    credential: "https://coursera.org/share/d7bf4324c4c0c262e34a423a7119be12",
    icon: "🧠",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "Meta Full Stack Developer",
    issuer: "Meta",
    date: "2025",
    credential: "https://coursera.org/share/8259f312528370976b4e21d77e5ecc69",
    icon: "⚛️",
    color: "from-emerald-500 to-teal-500"
  },
  {
    title: "Building AI Agents and Agentic Workflows",
    issuer: "IBM",
    date: "2025",
    credential: "https://coursera.org/share/566a90ebc39fbd69e4362519d488b24a",
    icon: "🔧",
    color: "from-orange-500 to-red-500"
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
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-purple-500/10 to-cyan-500/10 border border-purple-500/20 mb-6">
            <Award className="w-4 h-4 text-purple-400" />
            <span className="text-sm font-medium text-purple-300">Professional Credentials</span>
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

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {certifications.map((cert, index) => (
            <a
              key={cert.title}
              href={cert.credential}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:border-slate-700 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s backwards`
              }}
            >
              {/* Gradient overlay on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="text-5xl mb-4 transform group-hover:scale-110 transition-transform duration-300">
                  {cert.icon}
                </div>

                {/* Title */}
                <h3 className="text-lg font-bold text-white mb-2 line-clamp-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-purple-400 group-hover:to-cyan-400 transition-all duration-300">
                  {cert.title}
                </h3>

                {/* Issuer */}
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <p className="text-sm text-slate-400">{cert.issuer}</p>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between pt-3 border-t border-slate-800">
                  <span className="text-xs font-medium text-slate-500">{cert.date}</span>
                  <ExternalLink className={`w-4 h-4 transition-all duration-300 ${hoveredIndex === index ? 'text-purple-400 translate-x-1 -translate-y-1' : 'text-slate-600'}`} />
                </div>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'linear-gradient(45deg, transparent 30%, rgba(255,255,255,0.1) 50%, transparent 70%)',
                  backgroundSize: '200% 200%',
                  animation: hoveredIndex === index ? 'shine 1.5s ease-in-out' : 'none'
                }}
              ></div>
            </a>
          ))}
        </div>

        {/* Footer note */}
        <div className="text-center mt-12 opacity-0 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          <p className="text-slate-500 text-sm">
            Click any certification to view the official credential
          </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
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

        @keyframes shine {
          0% { background-position: -200% -200%; }
          100% { background-position: 200% 200%; }
        }

        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }

        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </section>
  );
};

export default Certifications;