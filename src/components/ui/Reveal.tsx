"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function Reveal({ children }: { children: React.ReactNode }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const observe = useCallback((el: HTMLDivElement) => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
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
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (ref.current) observe(ref.current);
  }, [observe]);

  return (
    <div ref={ref} className="reveal" data-visible={visible ? "true" : "false"}>
      {children}
    </div>
  );
}
