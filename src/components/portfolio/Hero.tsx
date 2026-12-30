import { Github, Linkedin } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { GITHUB, LINKEDIN } from "@/content";
import ProjectRibbon from "./ProjectRibbon";

export default function Hero({ id }: { id?: string }) {
  return (
    <section id={id} className="pt-12 md:pt-20">
      <div className="container-page">
      <h1 className="max-w-[17ch] text-balance text-[clamp(2.6rem,6.6vw,5.75rem)] font-semibold leading-[1] tracking-[-0.045em]">
        Building intelligent AI systems and the <span className="whitespace-nowrap">real-world</span> apps they power
      </h1>

      <div className="mt-8 grid items-end gap-8 md:mt-10 md:grid-cols-[minmax(0,1fr)_auto]">
        <p className="max-w-[56ch] text-pretty text-lg text-sub md:text-xl md:leading-[1.5]">
          I'm Omar Shaikh, an AI application developer and computer science graduate. I build multimodal LLM and agentic AI
          applications.
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Magnetic>
            <a href="#contact" className="btn bg-ink text-white hover:bg-grape">
              Get in touch
            </a>
          </Magnetic>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">
            <Github className="h-[18px] w-[18px]" aria-hidden />
            <span>GitHub</span>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">
            <Linkedin className="h-[18px] w-[18px]" aria-hidden />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>

      </div>

      <div className="mt-8 md:mt-10">
        <ProjectRibbon />
      </div>
    </section>
  );
}
