import { Reveal } from "@/components/ui/Reveal";
import { Github, Linkedin } from "lucide-react";

const links = [
  { icon: Github, href: "https://github.com/OS264", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/omar-s-070690284", label: "LinkedIn" },
];

export default function Hero({ id }: { id?: string }) {
  return (
    <section id={id} className="section py-20">
      <div className="section-inner">
        <div className="section-head">
          <div className="eyebrow">Omar Shaikh · Agentic AI Engineer</div>
          <Reveal>
            <h1 className="h1 font-display text-balance">
              Building Intelligent AI Systems and Real-World AI Applications
            </h1>
          </Reveal>
          <Reveal>
            <p className="lead">CSE @ MIT ADT University.</p>
          </Reveal>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          {links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.label === "Email" ? "_self" : "_blank"}
              rel={link.label === "Email" ? undefined : "noopener noreferrer"}
              className="btn"
              aria-label={link.label}
            >
              <link.icon className="w-4 h-4 shrink-0" />
              <span className="break-words">{link.label}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
