import { useEffect, useRef, useState } from "react";

type RevealProps = {
  children: React.ReactNode;
  /** Stagger offset in ms */
  delay?: number;
  className?: string;
};

/** Fades and rises its content once, when it first scrolls into view. */
export function Reveal({ children, delay = 0, className = "" }: RevealProps) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      typeof IntersectionObserver === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -60px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal ${className}`}
      data-visible={visible ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/** Shared section heading: title, meta line and a hairline that draws in. */
export function SectionHeading({ title, meta }: { title: string; meta?: string }) {
  return (
    <Reveal className="md:sticky md:top-24 md:self-start">
      <div className="rule mb-6" />
      <h2 className="section-title">{title}</h2>
      {meta && <p className="section-meta">{meta}</p>}
    </Reveal>
  );
}
