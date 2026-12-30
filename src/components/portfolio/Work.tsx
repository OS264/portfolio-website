import { useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import ArrowLink from "@/components/ui/ArrowLink";
import symptoms from "@/assets/work/symptoms.webp";
import chat from "@/assets/work/chat.webp";
import report from "@/assets/work/report.webp";

const TABS = [
  {
    label: "Symptoms",
    src: symptoms,
    text: "Pick 2 to 5 symptoms by search or body area. The AI explains the likely cause, home care, warning signs and which specialist to see.",
  },
  {
    label: "Questions",
    src: chat,
    text: "Type or speak in English, Hindi or Marathi, and have the answer read aloud.",
  },
  {
    label: "Lab reports",
    src: report,
    text: "Upload a PDF or a photo of a lab report and get the results in plain language.",
  },
];

function HealthCareAI() {
  const [tab, setTab] = useState(0);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!move) return;
    e.preventDefault();
    const to = (tab + move + TABS.length) % TABS.length;
    setTab(to);
    e.currentTarget.querySelectorAll<HTMLButtonElement>("[role=tab]")[to].focus();
  };

  return (
    <article id="healthcare-ai" className="grid gap-10 overflow-hidden rounded-[32px] bg-lilac p-6 md:p-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div className="flex min-w-0 flex-col items-start">
        <h3 className="text-4xl font-semibold tracking-[-0.035em] md:text-5xl">HealthCare AI</h3>
        <p className="mt-5 text-pretty text-lg">
          A health assistant that explains symptoms and lab reports in plain words, and finds care nearby. Two AI models
          handle text and images, and a scikit-learn model covers 132 symptoms and 41 conditions.
        </p>

        <div
          role="tablist"
          aria-label="HealthCare AI features"
          onKeyDown={onKeyDown}
          className="mt-8 flex max-w-full rounded-full bg-white/70 p-1"
        >
          {TABS.map((t, i) => (
            <button
              key={t.label}
              type="button"
              role="tab"
              id={`feature-tab-${i}`}
              aria-selected={tab === i}
              aria-controls="feature-panel"
              tabIndex={tab === i ? 0 : -1}
              onClick={() => setTab(i)}
              className={`relative h-11 whitespace-nowrap rounded-full px-2.5 text-[15px] font-medium transition-colors duration-200 sm:px-5 sm:text-base ${
                tab === i ? "text-white" : "hover:text-grape"
              }`}
            >
              {tab === i && (
                <motion.span
                  layoutId="feature-pill"
                  className="absolute inset-0 rounded-full bg-grape"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative">{t.label}</span>
            </button>
          ))}
        </div>
        <p className="mt-4 min-h-[4.7em] text-pretty">{TABS[tab].text}</p>

        <p className="mt-4 text-base text-sub">
          React, TypeScript, FastAPI, Groq, scikit-learn and Docker.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-auto lg:pt-8">
          <ArrowLink href="https://healthcare-ai-en9e.onrender.com" about="HealthCare AI">
            Open live app
          </ArrowLink>
          <a
            href="https://github.com/OS264/Intelligent_Healthcare_System#watch-the-launch-video"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            <span>Watch the launch video</span>
          </a>
        </div>
      </div>

      <div
        id="feature-panel"
        role="tabpanel"
        aria-labelledby={`feature-tab-${tab}`}
        className="relative -mb-6 aspect-[1280/900] self-end overflow-hidden rounded-t-xl bg-ink md:-mb-12 lg:-mr-12 lg:w-[calc(100%+3rem)] lg:rounded-tr-none"
      >
        {TABS.map((t, i) => (
          <motion.img
            key={t.label}
            src={t.src}
            alt={tab === i ? `HealthCare AI, ${t.label.toLowerCase()} screen` : ""}
            width={1280}
            height={900}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-left-top"
            initial={false}
            animate={{ opacity: tab === i ? 1 : 0, x: `${(i - tab) * 8}%`, scale: tab === i ? 1 : 0.97 }}
            transition={{ type: "spring", stiffness: 260, damping: 32 }}
          />
        ))}
      </div>
    </article>
  );
}

export default function Work({ id }: { id?: string }) {
  return (
    <section id={id} className="section container-page">
      <h2 className="section-title">An app you can open and use</h2>
      <div className="mt-10 md:mt-14">
        <HealthCareAI />
      </div>
    </section>
  );
}
