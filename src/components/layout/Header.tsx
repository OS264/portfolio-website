import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const sections = [
  { id: "intro", label: "Intro" },
  { id: "work", label: "Projects" },
  { id: "research", label: "Research" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
];

export default function Header() {
  const [activeId, setActiveId] = useState("intro");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [indicator, setIndicator] = useState({ x: 0, w: 0, ready: false });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Active section
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // Pill that slides behind the active link
  useEffect(() => {
    const measure = () => {
      const el = linkRefs.current[activeId];
      if (el) setIndicator({ x: el.offsetLeft, w: el.offsetWidth, ready: true });
    };
    measure();
    document.fonts?.ready.then(measure);
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView();
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ease-out ${
        scrolled || menuOpen ? "bg-void" : "bg-void/0"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("intro");
          }}
          className="text-lg font-bold"
        >
          Omar Shaikh
        </a>

        <nav className="relative isolate -mr-4 hidden items-center md:flex" aria-label="Sections">
          {sections.map(({ id, label }) => (
            <a
              key={id}
              ref={(el) => {
                linkRefs.current[id] = el;
              }}
              href={`#${id}`}
              aria-current={activeId === id ? "true" : undefined}
              onClick={(e) => {
                e.preventDefault();
                scrollTo(id);
              }}
              className={`rounded-lg px-4 py-1.5 text-base font-medium transition-colors duration-300 ease-out ${
                activeId === id ? "text-void" : "hover:text-signal"
              }`}
            >
              {label}
            </a>
          ))}
          <span
            aria-hidden
            className="absolute inset-y-0 left-0 -z-10 rounded-lg bg-frost transition-[transform,width] duration-500 ease-out"
            style={{
              width: indicator.w,
              transform: `translateX(${indicator.x}px)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-11 w-11 place-items-center rounded-full md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X className="h-6 w-6" aria-hidden /> : <Menu className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`grid overflow-hidden transition-[grid-template-rows,opacity] duration-300 ease-out md:hidden ${
          menuOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <nav className="min-h-0" aria-label="Sections">
          <div className="container-page flex flex-col pb-4">
            {sections.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                tabIndex={menuOpen ? 0 : -1}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(id);
                }}
                className={`flex h-12 items-center text-lg font-semibold ${activeId === id ? "text-signal" : ""}`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>
    </header>
  );
}
