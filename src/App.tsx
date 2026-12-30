import { lazy, Suspense, useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Index from "@/pages/Index";

const CommandMenu = lazy(() => import("@/components/layout/CommandMenu"));

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuUsed, setMenuUsed] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() !== "k" || !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      setMenuOpen((o) => !o);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (menuOpen) setMenuUsed(true);
  }, [menuOpen]);

  return (
    <MotionConfig reducedMotion="user">
      <Header onOpenMenu={() => setMenuOpen(true)} />
      <main>
        <Index />
      </main>
      <Footer />
      {menuUsed && (
        <Suspense fallback={null}>
          <CommandMenu open={menuOpen} onOpenChange={setMenuOpen} />
        </Suspense>
      )}
      <Analytics />
    </MotionConfig>
  );
}
