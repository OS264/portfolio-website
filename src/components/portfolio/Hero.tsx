import { ChevronDown, Download, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

const socialLinks = [
  { 
    icon: Github, 
    href: "https://github.com/OS264", 
    label: "GitHub",
    color: "hover:bg-slate-700"
  },
  { 
    icon: Linkedin, 
    href: "https://www.linkedin.com/in/omar-s-070690284", 
    label: "LinkedIn",
    color: "hover:bg-blue-600"
  },
  { 
    icon: Mail, 
    href: "mailto:shaikhomar264@gmail.com", 
    label: "Email",
    color: "hover:bg-red-600"
  },
];

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleDownloadResume = () => {
    window.open("PASTE_YOUR_RESUME_LINK_HERE", "_blank");
  };

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large gradient orbs */}
        <div 
          className="absolute top-1/4 -left-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            transform: `translate(${mousePosition.x}px, ${mousePosition.y}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>
        <div 
          className="absolute bottom-1/4 -right-48 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse"
          style={{
            animationDelay: '1.5s',
            transform: `translate(${-mousePosition.x}px, ${-mousePosition.y}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        ></div>
        
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        
        {/* Floating particles */}
        <div className="absolute top-1/3 left-1/4 w-2 h-2 bg-violet-400/30 rounded-full animate-float"></div>
        <div className="absolute top-2/3 right-1/3 w-3 h-3 bg-fuchsia-400/30 rounded-full animate-float" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-2/3 w-2 h-2 bg-pink-400/30 rounded-full animate-float" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 mb-8 opacity-0 animate-fadeIn">
          <Sparkles className="w-4 h-4 text-violet-400" />
          <span className="text-sm font-medium text-violet-300">OMAR SHAIKH</span>
        </div>

        {/* Main Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 opacity-0 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
          <span className="text-white block mb-2">Crafting Code &</span>
          <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent inline-block animate-gradient">
            AI-Powered Solutions
          </span>
        </h1>

        {/* Description */}
        <p className="text-slate-400 text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto mb-8 leading-relaxed opacity-0 animate-fadeIn" style={{ animationDelay: '0.4s' }}>
          Computer Science student passionate about building 
          <span className="text-violet-400 font-semibold"> intelligent applications</span>, 
          <span className="text-fuchsia-400 font-semibold"> full-stack solutions</span>, and 
          <span className="text-pink-400 font-semibold"> exploring cutting-edge AI</span> technologies.
        </p>

        {/* Social Links */}
        <div className="flex items-center justify-center gap-4 mb-10 opacity-0 animate-fadeIn" style={{ animationDelay: '0.6s' }}>
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`p-4 bg-slate-800/50 backdrop-blur-sm border border-slate-700 rounded-xl ${social.color} transition-all duration-300 hover:scale-110 hover:border-slate-600 group`}
              aria-label={social.label}
            >
              <social.icon className="w-6 h-6 text-slate-400 group-hover:text-white transition-colors" />
            </a>
          ))}
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 opacity-0 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <button
            onClick={handleDownloadResume}
            className="bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/50 flex items-center gap-3 group"
          >
            <Download className="w-5 h-5 group-hover:animate-bounce" />
            Download Resume
          </button>
          <button
            onClick={scrollToProjects}
            className="bg-slate-800/50 backdrop-blur-sm border border-slate-700 hover:bg-slate-700/50 hover:border-slate-600 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 hover:scale-105 flex items-center gap-3 group"
          >
            View Projects
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </button>
        </div>

        {/* Stats or Quick Info */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-3xl mx-auto mt-16 opacity-0 animate-fadeIn" style={{ animationDelay: '1s' }}>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-violet-500/50 transition-all duration-300 group">
            <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-2">4+</div>
            <div className="text-slate-400 text-sm">AI/ML Certifications</div>
            <div className="text-violet-400/60 text-xs mt-1 group-hover:text-violet-400 transition-colors">IBM, Meta, Coursera</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-fuchsia-500/50 transition-all duration-300 group">
            <div className="text-3xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent mb-2">2+</div>
            <div className="text-slate-400 text-sm">Full-Stack Projects</div>
            <div className="text-fuchsia-400/60 text-xs mt-1 group-hover:text-fuchsia-400 transition-colors">AI & Web Development</div>
          </div>
          <div className="bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-xl p-6 hover:border-pink-500/50 transition-all duration-300 group">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-2">2+</div>
            <div className="text-slate-400 text-sm">Research Papers</div>
            <div className="text-pink-400/60 text-xs mt-1 group-hover:text-pink-400 transition-colors">Machine Learning</div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-fadeIn" style={{ animationDelay: '1.2s' }}>
        <div className="w-8 h-12 border-2 border-slate-600 rounded-full flex justify-center p-2">
          <div className="w-1.5 h-1.5 bg-violet-400 rounded-full animate-scroll"></div>
        </div>
        <p className="text-slate-500 text-xs mt-2">Scroll Down</p>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }

        @keyframes scroll {
          0% { transform: translateY(0); opacity: 0; }
          50% { opacity: 1; }
          100% { transform: translateY(16px); opacity: 0; }
        }

        .animate-fadeIn {
          animation: fadeIn 0.8s ease-out forwards;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-scroll {
          animation: scroll 2s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;
