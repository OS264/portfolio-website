"use client";

import { useEffect, useState } from "react";

const sections = ["intro", "work", "research", "credentials", "contact"];

export default function Header() {
  const [activeId, setActiveId] = useState<string>("intro");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { threshold: 0.25, rootMargin: "-40% 0px -55% 0px" },
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setActiveId(id);
  };

  return (
    <header className="sticky top-0 z-50 glass border-b border-bone/10">
      <div className="flex items-center justify-between px-6 py-4">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("intro");
          }}
          className="flex items-center"
        >
          <span className="font-display font-bold tracking-tighter"><span className="text-vermillion">O</span><span className="text-bone">mar Shaikh</span></span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {sections.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(id);
              }}
              className={`text-bone/70 hover:text-bone transition-colors border-b-2 pb-1 ${
                activeId === id ? "text-vermillion border-vermillion" : "border-transparent"
              }`}
            >
              {id === "work" ? "Projects" : id.charAt(0).toUpperCase() + id.slice(1)}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
