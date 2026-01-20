import { Award, BookOpen, Calendar, ExternalLink, FileText } from 'lucide-react';
import { useState } from 'react';

const publications = [
  {
    title: "Enhancing the Accuracy and Prediction of Disease using Ensemble Learning Method",
    abstract: "This project uses Naïve Bayes, Decision Tree, and Random Forest for disease prediction. It analyzes patient data through preprocessing, feature selection, and model training. Performance is evaluated using accuracy, precision, recall, and F1-score to support early diagnosis",
    journal: "INTERNATIONAL JOURNAL OF NOVEL RESEARCH AND DEVELOPMENT (IJNRD)",
    year: "2025",
    doi: "https://ijnrd.org/papers/IJNRD2504485.pdf",
    tags: ["AI/ML", "Healthcare", "NumPy", "Pandas", "Scikit-Learn", "Supervised Learning", "Diagnosis"],
    status: "Published"
  },
  {
    title: "Review on Solar-Powered IoT Enabled EV Charging Station",
    abstract: "This project develops a solar-powered EV charging station using IoT and Arduino to monitor and store energy. It promotes clean energy by replacing fossil fuels with renewable solar power. LDR sensors track sunlight, and the system stores energy in batteries and sends data to the cloud.",
    journal: "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)",
    year: "2023",
    doi: "https://www.ijarsct.co.in/Paper8656.pdf",
    tags: ["Internet of Things", "Arduino UNO R3", "Data Collection", "Sensors", "DC-DC converter"],
    status: "Published"
  },
  {
    title: "Design and Development of an Intelligent Healthcare System for Patient-Centered Services",
    abstract: "The rapid growth of artificial intelligence (AI) has opened new opportunities for improving healthcare delivery through intelligent applications. Traditional disease prediction systems rely primarily on symptom analysis but often lack the ability to provide comprehensive patient support beyond diagnosis. ",
    journal: "International Journal For Multidisciplinary Research (IJFMR)",
    year: "2026",
    doi: "#",
    tags: ["AI/ML", "Healthcare Application", "Llama 3.3 70B", "Llama 4 Scout", "Telemedicine"],
    status: "Under Review"
  },
];

const Research = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section id="research" className="min-h-screen py-20 px-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background elements (Consistent with your theme) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-48 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 -right-48 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 opacity-0 animate-fadeIn">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-500/10 to-fuchsia-500/10 border border-violet-500/20 mb-6">
            <BookOpen className="w-4 h-4 text-violet-400" />
            <span className="text-sm font-medium text-violet-300 uppercase tracking-wider">Academic Contributions</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-white via-violet-200 to-fuchsia-200 bg-clip-text text-transparent">
              Research & Publications
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Contributing to the advancement of AI and machine learning through rigorous research.
          </p>
        </div>

        {/* Publications List */}
        <div className="space-y-6">
          {publications.map((pub, index) => (
            <div
              key={index}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8 hover:border-slate-700 transition-all duration-500 hover:scale-[1.01] hover:shadow-2xl hover:shadow-violet-500/10"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.2}s backwards`
              }}
            >
              {/* Subtle Gradient overlay */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-violet-500/5 to-fuchsia-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  {/* Icon Container */}
                  <div className="p-4 rounded-xl bg-slate-800/50 border border-slate-700 group-hover:scale-110 group-hover:border-violet-500/50 transition-all duration-300 shrink-0">
                    <FileText className="w-7 h-7 text-violet-400" />
                  </div>

                  {/* Content Area */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col mb-4">
                      <h3 className="text-xl md:text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-violet-400 group-hover:to-fuchsia-400 transition-all duration-300">
                        {pub.title}
                      </h3>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <BookOpen className="w-4 h-4 text-violet-400/70" />
                          {pub.journal}
                        </span>
                        <span className="flex items-center gap-1.5 text-slate-400">
                          <Calendar className="w-4 h-4 text-fuchsia-400/70" />
                          {pub.year}
                        </span>
                        <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                          pub.status === 'Published' 
                            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          <Award className="w-3 h-3" />
                          {pub.status}
                        </span>
                      </div>
                    </div>

                    <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-6 line-clamp-3 group-hover:line-clamp-none transition-all duration-500">
                      {pub.abstract}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 mb-8">
                      {pub.tags.map((tag, tagIndex) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 text-xs font-medium bg-slate-800/50 text-slate-300 rounded-lg border border-slate-700 group-hover:border-violet-500/30 transition-all duration-300"
                          style={{
                            animation: hoveredIndex === index ? `slideIn 0.3s ease-out ${tagIndex * 0.05}s backwards` : 'none'
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Action Button - Simplified as requested */}
                    <div className="pt-6 border-t border-slate-800/50">
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 rounded-xl text-sm font-bold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-violet-500/20 group/btn"
                      >
                        <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" />
                        Read Full Publication
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer Stats - Consistent with Hero/Skills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-16 opacity-0 animate-fadeIn" style={{ animationDelay: '0.8s' }}>
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 text-center hover:border-violet-500/30 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-violet-400 to-purple-400 bg-clip-text text-transparent mb-1">{publications.filter(p => p.status === 'Published').length}</div>
            <div className="text-slate-500 text-xs uppercase tracking-widest font-bold">Papers Published</div>
          </div>
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 text-center hover:border-fuchsia-500/30 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-fuchsia-400 to-pink-400 bg-clip-text text-transparent mb-1">2026</div>
            <div className="text-slate-500 text-xs uppercase tracking-widest font-bold">Latest Entry</div>
          </div>
          <div className="bg-slate-900/40 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 text-center hover:border-pink-500/30 transition-all duration-300">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-rose-400 bg-clip-text text-transparent mb-1">3+</div>
            <div className="text-slate-500 text-xs uppercase tracking-widest font-bold">Research Areas</div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideIn {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.8s ease-out forwards; }
      `}</style>
    </section>
  );
};

export default Research;