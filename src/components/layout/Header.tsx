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
  const progressRef = useRef<HTMLDivElement>(null);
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

  // Scroll state and reading progress, written straight to the DOM to avoid re-renders
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${p})`;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Sliding underline under the active link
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
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color] duration-300 ease-out ${
        scrolled || menuOpen ? "border-line/10 bg-canvas/90 backdrop-blur-md" : "border-transparent bg-canvas/0"
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between">
        <a
          href="#intro"
          onClick={(e) => {
            e.preventDefault();
            scrollTo("intro");
          }}
          className="text-base font-medium text-bone"
        >
          Omar Shaikh
        </a>

        <nav className="relative hidden items-center gap-8 md:flex" aria-label="Sections">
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
              className={`py-2 text-sm transition-colors duration-150 ease-out ${
                activeId === id ? "text-bone" : "text-sub hover:text-bone"
              }`}
            >
              {label}
            </a>
          ))}
          <span
            aria-hidden
            className="absolute -bottom-px left-0 h-px bg-vermillion transition-[transform,opacity] duration-500 ease-out"
            style={{
              width: indicator.w,
              transform: `translateX(${indicator.x}px)`,
              opacity: indicator.ready ? 1 : 0,
            }}
          />
        </nav>

        <button
          type="button"
          className="-mr-2 grid h-9 w-9 place-items-center rounded-md text-sub transition-colors hover:text-bone md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((o) => !o)}
        >
          {menuOpen ? <X className="h-[18px] w-[18px]" strokeWidth={1.5} /> : <Menu className="h-[18px] w-[18px]" strokeWidth={1.5} />}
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
                className={`flex h-11 items-center text-[15px] ${activeId === id ? "text-bone" : "text-sub"}`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>
      </div>

      {/* Reading progress */}
      <div
        ref={progressRef}
        aria-hidden
        className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-vermillion/70"
        style={{ transform: "scaleX(0)" }}
      />
    </header>
  );
}
