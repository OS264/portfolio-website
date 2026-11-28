"use client";

import { Reveal } from "@/components/ui/Reveal";
import { Copy, Check, ExternalLink, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";

const EMAIL = "shaikhomar264@gmail.com";

const socialLinks = [
  { icon: Github, href: "https://github.com/OS264", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/omar-s-070690284", label: "LinkedIn" },
];

export default function Contact({ id }: { id?: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id={id} className="section">
      <div className="section-inner">
        <div className="section-head">
          <div className="eyebrow">Open for new roles</div>
          <Reveal>
            <h1 className="h1 font-display text-balance">
              Let&rsquo;s work together
            </h1>
          </Reveal>
          <Reveal>
            <p className="lead">
              Agentic AI Engineer · CSE @ MIT ADT University. Email is the fastest way to reach me.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Reveal>
            <a
              href={`mailto:${EMAIL}`}
              target="_self"
              className="btn btn-vermillion flex-wrap max-w-[240px] text-center sm:text-left"
            >
              <Mail className="w-4 h-4 shrink-0" />
              <span className="break-words">{EMAIL}</span>
            </a>
          </Reveal>
          <Reveal>
            <button
              onClick={handleCopy}
              className="btn"
              aria-label="Copy email address"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 shrink-0" /> Copied
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 shrink-0" /> Copy
                </>
              )}
            </button>
          </Reveal>
        </div>

        <div className="mt-16 flex flex-col sm:flex-row items-center justify-center gap-8">
          <p className="text-xs font-semibold text-muted tracking-wider uppercase">
            Professional networks
          </p>
          <div className="flex items-center gap-6 flex-wrap">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link text-sm break-words"
              >
                <social.icon className="w-4 h-4 shrink-0" /> {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
