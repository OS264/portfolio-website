import { Reveal, SectionHeading } from "@/components/ui/Reveal";
import { ArrowUpRight, Check, Copy, Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const EMAIL = "shaikhomar264@gmail.com";

const socialLinks = [
  { icon: Github, href: "https://github.com/OS264", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/omar-s-070690284", label: "LinkedIn" },
];

export default function Contact({ id }: { id?: string }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id={id} className="section pb-32 md:pb-40">
      <div className="container-page section-grid">
        <SectionHeading title="Contact" />

        <div className="min-w-0">
          <Reveal>
            <p className="flex items-center gap-3 font-mono text-xs text-sub">
              <span className="relative flex h-1.5 w-1.5">
                <span className="live-ring absolute inset-0 rounded-full bg-vermillion" />
                <span className="relative h-1.5 w-1.5 rounded-full bg-vermillion" />
              </span>
              Open to new roles
            </p>
            <p className="mt-6 max-w-[34rem] text-lg leading-[1.6] text-sub">
              Agentic AI engineer, CSE at MIT ADT University. Email is the fastest way to reach me.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <a
              href={`mailto:${EMAIL}`}
              className="group mt-10 inline-block max-w-full font-display text-[28px] font-normal leading-[1.2] tracking-[-0.01em] text-bone sm:text-[40px] md:text-[48px] md:tracking-[-0.02em]"
            >
              <span className="break-all sm:break-normal">{EMAIL}</span>
              <span
                aria-hidden
                className="mt-2 block h-px origin-left scale-x-[0.25] bg-vermillion transition-transform duration-500 ease-out group-hover:scale-x-100"
              />
            </a>
          </Reveal>

          <Reveal delay={180}>
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <button type="button" onClick={handleCopy} className="btn-secondary min-w-[140px]" aria-live="polite">
                <span className="relative grid h-4 w-4 place-items-center">
                  <Copy
                    className={`absolute h-4 w-4 transition-[opacity,transform] duration-200 ease-out ${
                      copied ? "scale-75 opacity-0" : "opacity-100"
                    }`}
                    strokeWidth={1.5}
                  />
                  <Check
                    className={`absolute h-4 w-4 text-ember transition-[opacity,transform] duration-200 ease-out ${
                      copied ? "opacity-100" : "scale-75 opacity-0"
                    }`}
                    strokeWidth={1.75}
                  />
                </span>
                {copied ? "Copied" : "Copy email"}
              </button>

              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/l link"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                  {social.label}
                  <ArrowUpRight
                    className="h-4 w-4 text-muted transition-transform duration-150 ease-out group-hover/l:-translate-y-0.5 group-hover/l:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
