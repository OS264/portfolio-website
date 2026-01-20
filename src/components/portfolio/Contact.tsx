import { ArrowRight, Briefcase, CheckCircle, Github, Linkedin, Mail } from 'lucide-react';
import { useState } from 'react';

const socialLinks = [
  { 
    icon: Github, 
    href: "https://github.com/OS264", 
    label: "GitHub",
    color: "from-slate-800 to-slate-900 shadow-slate-950/50"
  },
  { 
    icon: Linkedin, 
    href: "https://www.linkedin.com/in/omar-s-070690284", 
    label: "LinkedIn",
    color: "from-blue-600 to-indigo-700 shadow-blue-900/50"
  },
  { 
    icon: Mail, 
    href: "mailto:shaikhomar264@gmail.com", 
    label: "Email",
    color: "from-fuchsia-600 to-purple-700 shadow-fuchsia-900/50"
  },
];

const Contact = () => {
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const data = new FormData(form);
    
    setStatus("sending");

    // REPLACE 'YOUR_FORMSPREE_ID' with the ID from your Formspree dashboard
    fetch("https://formspree.io/f/YOUR_FORMSPREE_ID", {
      method: "POST",
      body: data,
      headers: {
        'Accept': 'application/json'
      }
    }).then(response => {
      if (response.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    }).catch(error => {
      setStatus("error");
    });
  };

  return (
    <section id="contact" className="min-h-screen py-24 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden flex flex-col justify-center">
      {/* Background Ambience */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-violet-600/10 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="max-w-4xl mx-auto w-full relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-900/80 border border-slate-800 mb-6 shadow-xl">
            <Briefcase className="w-3.5 h-3.5 text-violet-400" />
            <span className="text-xs font-bold text-violet-300 uppercase tracking-[0.2em]">Open for New Roles</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent">
              Hire Me for Your Team
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto leading-relaxed">
            I'm looking for opportunities to contribute to high-impact AI projects and modern web ecosystems. Let’s discuss how I can add value to your organization.
          </p>
        </div>

        {/* Contact Form */}
        <div className="opacity-0 animate-fadeIn" style={{ animationDelay: '0.3s' }}>
          <form 
            onSubmit={handleSubmit}
            className="bg-slate-900/40 backdrop-blur-xl border border-slate-800/50 rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden"
          >
            {/* Success Overlay */}
            {status === "success" && (
              <div className="absolute inset-0 bg-slate-950/90 backdrop-blur-md z-20 flex items-center justify-center animate-fadeIn">
                <div className="text-center p-8">
                  <div className="w-20 h-20 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/50 animate-scaleIn">
                    <CheckCircle className="w-10 h-10 text-emerald-400" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">Inquiry Received</h3>
                  <p className="text-slate-400">Thanks! I will review your message and reply via email shortly.</p>
                  <button onClick={() => setStatus("")} className="mt-6 text-violet-400 text-sm font-bold hover:text-violet-300 transition-colors uppercase tracking-widest">Send another</button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-300 ml-1 uppercase tracking-wider">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  placeholder="Enter your name"
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all duration-300 placeholder:text-slate-600"
                />
              </div>
              <div className="space-y-3">
                <label className="text-sm font-bold text-slate-300 ml-1 uppercase tracking-wider">Work Email</label>
                <input
                  type="email"
                  name="email"
                  required
                  placeholder="name@company.com"
                  className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all duration-300 placeholder:text-slate-600"
                />
              </div>
            </div>
            
            <div className="space-y-3 mb-10">
              <label className="text-sm font-bold text-slate-300 ml-1 uppercase tracking-wider">Role Details / Project Message</label>
              <textarea
                name="message"
                required
                placeholder="Tell me about the role or project you're hiring for..."
                className="w-full bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-4 text-white focus:outline-none focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 transition-all duration-300 min-h-[180px] resize-none placeholder:text-slate-600"
              />
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="w-full bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 disabled:grayscale text-white font-bold py-5 px-8 rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(139,92,246,0.3)] flex items-center justify-center gap-3 group"
            >
              {status === "sending" ? (
                <div className="w-6 h-6 border-3 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <>
                  <span className="text-lg">Submit </span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" />
                </>
              )}
            </button>
            
            {status === "error" && (
              <p className="text-red-400 text-center mt-4 text-sm font-medium animate-fadeIn">
                Something went wrong. Please try again or reach out on LinkedIn.
              </p>
            )}
          </form>
        </div>

        {/* Social presence */}
        <div className="mt-16 text-center opacity-0 animate-fadeIn" style={{ animationDelay: '0.5s' }}>
          <p className="text-slate-500 text-sm font-bold uppercase tracking-[0.2em] mb-8">Professional Networks</p>
          <div className="flex justify-center gap-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-4 bg-gradient-to-br ${social.color} rounded-2xl transition-all duration-300 hover:scale-125 hover:-translate-y-2 flex items-center justify-center group shadow-xl`}
                aria-label={social.label}
              >
                <social.icon className="w-6 h-6 text-white group-hover:scale-110 transition-transform" />
              </a>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-24 pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 opacity-0 animate-fadeIn" style={{ animationDelay: '0.7s' }}>
          <p className="text-slate-500 text-sm font-medium tracking-wide text-center">
              © {new Date().getFullYear()} <span className="text-slate-300">Omar Shaikh • Engineering with Purpose</span>
            </p>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes scaleIn { from { transform: scale(0.9); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
        .animate-scaleIn { animation: scaleIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
        @keyframes spin { to { transform: rotate(360deg); } }
        .animate-spin { animation: spin 0.8s linear infinite; }
      `}</style>
    </section>
  );
};

export default Contact;