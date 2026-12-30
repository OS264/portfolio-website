import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { swarm } from "@/components/swarm/signals";
import SectionTitle from "@/components/ui/SectionTitle";

type Publication = {
  title: string;
  abstract: string;
  journal: string;
  year: string;
  /** Missing while the paper is under review */
  url?: string;
  tags: string[];
};

const publications: Publication[] = [
  {
    title: "Enhancing the Accuracy and Prediction of Disease using Ensemble Learning Method",
    abstract:
      "Uses Naïve Bayes, Decision Tree and Random Forest for disease prediction. Patient data goes through preprocessing, feature selection and model training, and the models are evaluated on accuracy, precision, recall and F1-score to support early diagnosis.",
    journal: "International Journal of Novel Research and Development",
    year: "2025",
    url: "https://ijnrd.org/papers/IJNRD2504485.pdf",
    tags: ["AI/ML", "Healthcare", "NumPy", "Pandas", "Scikit-Learn", "Supervised learning", "Diagnosis"],
  },
  {
    title: "Review on Solar-Powered IoT Enabled EV Charging Station",
    abstract:
      "A solar-powered EV charging station that uses IoT and Arduino to monitor and store energy. LDR sensors track sunlight, batteries store the energy and readings are sent to the cloud.",
    journal: "International Journal of Advanced Research in Science, Communication and Technology",
    year: "2023",
    url: "https://www.ijarsct.co.in/Paper8656.pdf",
    tags: ["Internet of Things", "Arduino UNO R3", "Data collection", "Sensors", "DC-DC converter"],
  },
  {
    title: "Design and Development of an Intelligent Healthcare System for Patient-Centered Services",
    abstract:
      "Explores how AI can improve healthcare delivery beyond diagnosis, giving patients broader support through intelligent applications.",
    journal: "International Journal For Multidisciplinary Research",
    year: "2026",
    tags: ["AI/ML", "Healthcare application", "Llama 3.3 70B", "Llama 4 Scout", "Telemedicine"],
  },
];

export default function Research({ id }: { id?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  // The matching sheet in the swarm steps forward
  useEffect(() => {
    swarm.paper = open;
  }, [open]);

  return (
    <section id={id} className="overflow-x-clip py-24 md:py-40">
      <div className="container-page">
        <SectionTitle>Research</SectionTitle>

        <ul className="mt-12 space-y-3 md:mt-20 lg:max-w-[760px]">
          {publications.map((pub, i) => {
            const isOpen = open === i;
            return (
              <li
                key={pub.title}
                className={`rounded-2xl transition-colors duration-500 ease-out ${isOpen ? "bg-panel" : "bg-panel/60 hover:bg-panel"}`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`paper-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="grid w-full grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 rounded-2xl p-6 text-left md:grid-cols-[7rem_1fr_auto] md:p-7"
                  >
                    <span className="leading-6 text-haze md:pt-1">
                      {pub.url ? pub.year : `${pub.year}, under review`}
                    </span>
                    <span className="col-span-2 row-start-2 max-w-[38ch] text-balance text-xl font-semibold leading-snug md:col-span-1 md:row-start-auto md:text-2xl">
                      {pub.title}
                    </span>
                    <Plus
                      aria-hidden
                      className={`h-7 w-7 transition-transform duration-500 ease-out ${isOpen ? "rotate-[135deg]" : ""}`}
                    />
                  </button>
                </h3>
                <div id={`paper-${i}`} className="fold" data-open={isOpen}>
                  <div>
                    <div className="px-6 pb-7 md:pb-8 md:pl-[10.25rem] md:pr-16">
                      <p className="max-w-[66ch] text-pretty text-lg">{pub.abstract}</p>
                      <p className="mt-4 max-w-[66ch] text-haze">
                        {pub.url ? "Published in" : "Submitted to"} {pub.journal}. Covers {pub.tags.join(", ")}.
                      </p>
                      {pub.url && (
                        <a
                          href={pub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Read paper: ${pub.title}`}
                          className="btn mt-6"
                        >
                          Read paper
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
