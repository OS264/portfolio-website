import { Github, Linkedin } from "lucide-react";

export default function Hero({ id }: { id?: string }) {
  return (
    <section id={id} className="-mt-16 flex min-h-[100svh] flex-col justify-end pt-16">
      <div className="hero-shade pb-12 pt-40 md:pb-16">
        <div className="container-page grid items-end gap-8 lg:grid-cols-[minmax(0,1fr)_350px] lg:gap-16">
          <h1 className="display title-in text-balance text-[clamp(3.4rem,8.3vw,8rem)]">
            Building intelligent AI systems and the <span className="whitespace-nowrap">real-world</span> apps they power
          </h1>
          <div className="max-w-[34rem] lg:pb-2">
            <p className="text-pretty text-lg">
              I'm Omar Shaikh, an agentic AI engineer studying CSE at MIT ADT University. I build with Python, React and
              large language models. I have two published papers and a third under review.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
              <a href="https://github.com/OS264" target="_blank" rel="noopener noreferrer" className="btn">
                <Github className="h-[18px] w-[18px]" aria-hidden />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/omar-s-070690284"
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                <Linkedin className="h-[18px] w-[18px]" aria-hidden />
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
