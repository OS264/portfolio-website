import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { ArrowUpRight } from "lucide-react";

const publications = [
  {
    title: "Enhancing the Accuracy and Prediction of Disease using Ensemble Learning Method",
    abstract:
      "Uses Naïve Bayes, Decision Tree and Random Forest for disease prediction. Patient data goes through preprocessing, feature selection and model training, and the models are evaluated on accuracy, precision, recall and F1-score to support early diagnosis.",
    journal: "International Journal of Novel Research and Development",
    short: "IJNRD",
    year: "2025",
    doi: "https://ijnrd.org/papers/IJNRD2504485.pdf",
    tags: ["AI/ML", "Healthcare", "NumPy", "Pandas", "Scikit-Learn", "Supervised learning", "Diagnosis"],
    status: "Published",
  },
  {
    title: "Review on Solar-Powered IoT Enabled EV Charging Station",
    abstract:
      "A solar-powered EV charging station that uses IoT and Arduino to monitor and store energy. LDR sensors track sunlight, batteries store the energy and readings are sent to the cloud.",
    journal: "International Journal of Advanced Research in Science, Communication and Technology",
    short: "IJARSCT",
    year: "2023",
    doi: "https://www.ijarsct.co.in/Paper8656.pdf",
    tags: ["Internet of Things", "Arduino UNO R3", "Data collection", "Sensors", "DC-DC converter"],
    status: "Published",
  },
  {
    title: "Design and Development of an Intelligent Healthcare System for Patient-Centered Services",
    abstract:
      "Explores how AI can improve healthcare delivery beyond diagnosis, giving patients broader support through intelligent applications.",
    journal: "International Journal For Multidisciplinary Research",
    short: "IJFMR",
    year: "2026",
    doi: "#",
    tags: ["AI/ML", "Healthcare application", "Llama 3.3 70B", "Llama 4 Scout", "Telemedicine"],
    status: "Under review",
  },
];

const publishedCount = publications.filter((p) => p.status === "Published").length;

export default function Research({ id }: { id?: string }) {
  return (
    <section id={id} className="section">
      <div className="container-page section-grid">
        <SectionHeading
          title="Research"
          meta={`${publishedCount} published · ${publications.length - publishedCount} under review`}
        />

        <ol className="divide-y divide-line/[0.08] border-y border-line/[0.08]">
          {publications.map((pub, i) => {
            const published = pub.status === "Published";
            return (
              <li key={pub.title}>
                <Reveal delay={i * 80}>
                  <article className="group relative grid gap-4 py-8 sm:grid-cols-[48px_1fr] md:py-10">
                    <span
                      aria-hidden
                      className="absolute -left-4 top-8 hidden h-[calc(100%-64px)] w-px origin-top scale-y-0 bg-vermillion transition-transform duration-500 ease-out group-hover:scale-y-100 md:top-10 md:block md:h-[calc(100%-80px)]"
                    />
                    <span className="ref pt-1">[{i + 1}]</span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-muted">
                        <span className="tabular-nums text-sub">{pub.year}</span>
                        <span title={pub.journal}>{pub.short}</span>
                        <span className="flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${published ? "bg-vermillion" : "border border-line/30"}`}
                          />
                          <span className={published ? "text-sub" : "text-muted"}>{pub.status}</span>
                        </span>
                      </div>
                      <h3 className="mt-3 max-w-[40ch] font-display text-[22px] font-normal leading-[1.3] text-bone text-balance md:text-2xl">
                        {pub.title}
                      </h3>
                      <p className="mt-1 text-[13px] text-muted">{pub.journal}</p>
                      <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.65] text-sub text-pretty">{pub.abstract}</p>
                      <p className="mt-4 font-mono text-xs leading-5 text-muted">{pub.tags.join(" · ")}</p>
                      {pub.doi !== "#" && (
                        <a
                          href={pub.doi}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group/l link mt-6"
                        >
                          Read paper
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-150 ease-out group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5"
                            strokeWidth={1.5}
                          />
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
