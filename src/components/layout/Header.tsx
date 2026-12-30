import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Command, Menu } from "lucide-react";
import { SECTIONS } from "./sections";

const isMac = /mac|iphone|ipad/i.test(navigator.userAgent);

export default function Header({ onOpenMenu }: { onOpenMenu: () => void }) {
  const [active, setActive] = useState<string | null>(null);
  const [hovered, setHovered] = useState<string | null>(null);
  const lit = hovered ?? active;

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(e.target.id === "intro" ? null : e.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const id of ["intro", ...SECTIONS.map((s) => s.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <header className="pointer-events-none sticky top-0 z-50 pt-3 md:pt-4">
      <div className="container-page flex items-center justify-between gap-3">
        <a
          href="#intro"
          className="pointer-events-auto flex h-12 items-center rounded-full bg-white/90 px-4 text-lg font-semibold tracking-[-0.02em] backdrop-blur-md -ml-4"
        >
          Omar Shaikh
        </a>

        <div className="pointer-events-auto flex h-12 items-center gap-1 rounded-full bg-fog/90 p-1 backdrop-blur-md">
          <nav className="hidden md:flex" aria-label="Sections" onMouseLeave={() => setHovered(null)}>
            {SECTIONS.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "true" : undefined}
                onMouseEnter={() => setHovered(id)}
                className="relative flex h-10 items-center rounded-full px-2.5 text-base font-medium lg:px-4"
              >
                {lit === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-white shadow-[0_1px_4px_rgb(23_19_31/0.14)]"
                    transition={{ type: "spring", stiffness: 480, damping: 36 }}
                  />
                )}
                <span className="relative">{label}</span>
              </a>
            ))}
          </nav>
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open menu"
            title={`Open menu (${isMac ? "Command" : "Ctrl"} K)`}
            className="group flex h-10 items-center gap-2 rounded-full bg-ink px-4 text-white transition-[background-color,transform] duration-200 hover:bg-grape active:scale-95"
          >
            <Menu className="h-4 w-4 md:hidden" aria-hidden />
            {isMac ? <Command className="hidden h-4 w-4 md:block" aria-hidden /> : <span className="hidden text-base font-medium md:inline">Ctrl</span>}
            <span className="text-base font-medium md:hidden">Menu</span>
            <span className="hidden text-base font-medium md:inline">K</span>
          </button>
        </div>
      </div>
    </header>
  );
}
