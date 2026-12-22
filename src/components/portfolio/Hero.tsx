import { Fragment } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import HealthPreview from "./HealthPreview";

const HEADLINE = "Building intelligent AI systems and the real-world apps they power";

export default function Hero({ id }: { id?: string }) {
  const words = HEADLINE.split(" ");

  return (
    <section id={id} className="relative">
      <div className="container-page grid items-center gap-14 py-16 md:py-24 lg:min-h-[min(calc(100svh-64px),880px)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.04fr)] lg:gap-16 lg:py-16">
        <div>
          <p className="fade-rise font-mono text-xs text-sub" style={{ animationDelay: "80ms" }}>
            Omar Shaikh · Agentic AI engineer
          </p>

          <h1 className="mt-6 font-display text-[40px] font-normal leading-[1.06] tracking-[-0.02em] text-bone sm:text-[52px] lg:text-[60px] lg:tracking-[-0.03em]">
            {words.map((word, i) => (
              <Fragment key={i}>
                <span className="word-mask">
                  <span className="word-rise" style={{ animationDelay: `${160 + i * 45}ms` }}>
                    {word}
                  </span>
                </span>
                {i < words.length - 1 && " "}
              </Fragment>
            ))}
          </h1>

          <p
            className="fade-rise mt-6 max-w-[36rem] text-lg leading-[1.6] text-sub text-pretty"
            style={{ animationDelay: "700ms" }}
          >
            CSE at MIT ADT University. Agentic AI, machine learning and full-stack software, built with Python, React
            and large language models, plus two published papers and a third under review.
          </p>

          <div className="fade-rise mt-10 flex flex-wrap items-center gap-6" style={{ animationDelay: "820ms" }}>
            <a href="https://github.com/OS264" target="_blank" rel="noopener noreferrer" className="btn-primary">
              <Github className="h-4 w-4" strokeWidth={1.5} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/omar-s-070690284"
              target="_blank"
              rel="noopener noreferrer"
              className="group link"
            >
              LinkedIn
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-150 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                strokeWidth={1.5}
              />
            </a>
          </div>
        </div>

        <div className="fade-rise" style={{ animationDelay: "450ms" }}>
          <HealthPreview />
        </div>
      </div>
    </section>
  );
}
