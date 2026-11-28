import { Reveal } from "@/components/ui/Reveal";
import { Award, BookOpen, Calendar, ExternalLink, FileText } from "lucide-react";

const publications = [
  {
    title: "Enhancing the Accuracy and Prediction of Disease using Ensemble Learning Method",
    abstract:
      "Uses Naïve Bayes, Decision Tree, and Random Forest for disease prediction. Analyzes patient data through preprocessing, feature selection, and model training; evaluated using accuracy, precision, recall, and F1-score to support early diagnosis.",
    journal: "International Journal of Novel Research and Development (IJNRD)",
    year: "2025",
    doi: "https://ijnrd.org/papers/IJNRD2504485.pdf",
    tags: ["AI/ML", "Healthcare", "NumPy", "Pandas", "Scikit-Learn", "Supervised Learning", "Diagnosis"],
    status: "Published",
  },
  {
    title: "Review on Solar-Powered IoT Enabled EV Charging Station",
    abstract:
      "Solar-powered EV charging station using IoT and Arduino to monitor and store energy. LDR sensors track sunlight, energy is stored in batteries, and data is sent to the cloud.",
    journal: "International Journal of Advanced Research in Science, Communication and Technology (IJARSCT)",
    year: "2023",
    doi: "https://www.ijarsct.co.in/Paper8656.pdf",
    tags: ["Internet of Things", "Arduino UNO R3", "Data Collection", "Sensors", "DC-DC converter"],
    status: "Published",
  },
  {
    title: "Design and Development of an Intelligent Healthcare System for Patient-Centered Services",
    abstract:
      "Explores how AI can improve healthcare delivery beyond diagnosis, providing comprehensive patient support through intelligent applications.",
    journal: "International Journal For Multidisciplinary Research (IJFMR)",
    year: "2026",
    doi: "#",
    tags: ["AI/ML", "Healthcare Application", "Llama 3.3 70B", "Llama 4 Scout", "Telemedicine"],
    status: "Under Review",
  },
];

export default function Research({ id }: { id?: string }) {
  return (
    <section id={id} className="section">
      <div className="section-inner">
        <div className="section-head">
          <div className="eyebrow">Academic contributions</div>
          <Reveal>
            <h2 className="h2 font-display">Research & publications</h2>
          </Reveal>
        </div>

        <div className="space-y-8">
          {publications.map((pub, index) => (
            <div key={index} className="card">
              <Reveal>
                <div className="flex flex-col md:flex-row gap-6 items-start">
                  <div className="clay shrink-0 p-2.5 text-vermillion">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold leading-snug mb-2 break-words">
                      {pub.title}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted mb-3">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3 shrink-0" />
                        {pub.journal}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 shrink-0" />
                        {pub.year}
                      </span>
                      <span
                        className={`clay-inset px-2.5 py-0.5 text-[10px] font-semibold ${
                          pub.status === "Published"
                            ? "text-emerald-400"
                            : "text-amber-400"
                        }`}
                      >
                        <Award className="w-2.5 h-2.5 shrink-0" />
                        {pub.status}
                      </span>
                    </div>
                    <p className="text-sm text-muted leading-relaxed mb-4 break-words">
                      {pub.abstract}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {pub.tags.map((tag) => (
                        <span
                          key={tag}
                          className="clay-inset px-2.5 py-0.5 text-xs text-muted break-words"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    {pub.doi !== "#" && (
                      <a
                        href={pub.doi}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link"
                      >
                        <ExternalLink className="w-3.5 h-3.5 shrink-0" /> Read paper
                      </a>
                    )}
                  </div>
                </div>
              </Reveal>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
