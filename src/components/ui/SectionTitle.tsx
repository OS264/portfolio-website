import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

/** Section heading that closes in from wide tracking, like a film title card. */
export default function SectionTitle({ children }: { children: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.4"] });
  const letterSpacing = useTransform(scrollYProgress, [0, 1], ["0.6em", "-0.01em"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [0, 1]);

  return (
    <div ref={ref}>
      <motion.h2
        className="display whitespace-nowrap text-[clamp(4.5rem,13vw,11rem)]"
        style={still ? undefined : { letterSpacing, opacity }}
      >
        {children}
      </motion.h2>
    </div>
  );
}
