import { useEffect, useRef, useState } from "react";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import { swarm } from "@/components/swarm/signals";
import SectionTitle from "@/components/ui/SectionTitle";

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
      swarm.burst = 1;
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section id={id} className="flex min-h-[calc(100svh-120px)] flex-col justify-center overflow-x-clip py-24">
      <div className="container-page">
        <SectionTitle>Contact</SectionTitle>

        <p className="mt-8 max-w-[34rem] text-xl text-haze">
          I'm open to new roles. Email is the fastest way to reach me.
        </p>
        <a
          href={`mailto:${EMAIL}`}
          className="mt-6 inline-block max-w-full text-[clamp(1.5rem,4.4vw,3.75rem)] font-semibold leading-tight tracking-[-0.02em] underline decoration-signal decoration-[3px] underline-offset-[0.2em] transition-colors duration-200 hover:text-signal"
        >
          {EMAIL}
        </a>

        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3">
          <button
            type="button"
            onClick={handleCopy}
            className="btn min-w-[156px]"
          >
            {copied ? <Check className="h-[18px] w-[18px]" aria-hidden /> : <Copy className="h-[18px] w-[18px]" aria-hidden />}
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
          {socialLinks.map((social) => (
            <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer" className="link">
              <social.icon className="h-[18px] w-[18px]" aria-hidden />
              {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
