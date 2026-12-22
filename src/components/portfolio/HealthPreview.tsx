import { useEffect, useRef, useState } from "react";
import { Check, Video } from "lucide-react";

const SYMPTOMS = "Fever for 3 days, dry cough, tiredness";

const CONDITIONS = [
  { name: "Influenza", value: 64 },
  { name: "Common cold", value: 21 },
  { name: "COVID-19", value: 9 },
];

/*
  Phases of one run
  0 idle, 1 typing, 2 analyzing, 3 results, 4 route, 5 consult, 6 booked, 7 clearing
*/
const TIMELINE: [phase: number, at: number][] = [
  [1, 500],
  [2, 500 + SYMPTOMS.length * 38 + 250],
  [3, 3300],
  [4, 4400],
  [5, 5700],
  [6, 7300],
  [7, 11200],
];
const CYCLE = 11800;
const FINAL = 6;

function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener?.("change", on);
    return () => mq.removeEventListener?.("change", on);
  }, []);
  return reduced;
}

function CountUp({ value, active, delay = 0 }: { value: number; active: boolean; delay?: number }) {
  const [n, setN] = useState(active ? value : 0);
  useEffect(() => {
    if (!active) {
      setN(0);
      return;
    }
    let raf = 0;
    const start = performance.now() + delay;
    const dur = 900;
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - start) / dur));
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Frames can be throttled (background tabs, low power), so always land on the final value
    const settle = window.setTimeout(() => setN(value), delay + dur + 100);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(settle);
    };
  }, [active, value, delay]);
  return <>{n}%</>;
}

export default function HealthPreview() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState(0);
  const [typed, setTyped] = useState(0);
  const [running, setRunning] = useState(false);

  // Play only while on screen and the tab is visible
  useEffect(() => {
    if (reduced) return;
    const el = rootRef.current;
    if (!el) return;
    let inView = false;
    const sync = () => setRunning(inView && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    }, { threshold: 0.25 });
    io.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [reduced]);

  // Drive the timeline
  useEffect(() => {
    if (reduced) {
      setPhase(FINAL);
      setTyped(SYMPTOMS.length);
      return;
    }
    if (!running) return;
    const timers: number[] = [];
    const runCycle = () => {
      setPhase(0);
      setTyped(0);
      TIMELINE.forEach(([p, at]) => timers.push(window.setTimeout(() => setPhase(p), at)));
      timers.push(window.setTimeout(runCycle, CYCLE));
    };
    runCycle();
    return () => timers.forEach(clearTimeout);
  }, [running, reduced]);

  // Typewriter
  useEffect(() => {
    if (phase !== 1 || reduced) return;
    const id = window.setInterval(() => {
      setTyped((t) => {
        if (t >= SYMPTOMS.length) {
          clearInterval(id);
          return t;
        }
        return t + 1;
      });
    }, 38);
    return () => clearInterval(id);
  }, [phase, reduced]);

  const clearing = phase === 7;
  const showText = phase >= 1 && !clearing ? typed : clearing ? SYMPTOMS.length : 0;
  const results = phase >= 3 && !clearing;
  const route = phase >= 4 && !clearing;
  const consult = phase >= 5 && !clearing;
  const booked = phase >= 6 && !clearing;
  const analyzing = phase === 2;

  return (
    <div ref={rootRef} className="relative">
      <p className="sr-only">
        Preview of HealthAI Assistant: a patient enters symptoms, the model ranks likely conditions, the app routes
        to the nearest clinic and books a video consultation.
      </p>

      <div
        aria-hidden
        className="overflow-hidden rounded-[16px] border border-line/10 bg-surface shadow-[0_40px_80px_-32px_rgba(0,0,0,0.7)]"
      >
        {/* Title bar */}
        <div className="flex h-11 items-center justify-between border-b border-line/[0.06] px-4">
          <div className="flex items-center gap-3">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-line/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-line/10" />
              <span className="h-2.5 w-2.5 rounded-full bg-line/10" />
            </div>
            <span className="text-[13px] text-sub">HealthAI Assistant</span>
          </div>
          <span className="flex items-center gap-2 font-mono text-xs text-muted">
            <span className="relative flex h-1.5 w-1.5">
              {analyzing && <span className="live-ring absolute inset-0 rounded-full bg-vermillion" />}
              <span
                className={`relative h-1.5 w-1.5 rounded-full transition-colors duration-300 ${
                  analyzing ? "bg-vermillion" : "bg-line/25"
                }`}
              />
            </span>
            Llama 3.3 70B
          </span>
        </div>

        <div className="space-y-3 p-4 sm:p-5">
          {/* Symptoms */}
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-muted">
              <span>Symptoms</span>
              <span
                className={`font-mono transition-opacity duration-300 ${analyzing ? "opacity-100" : "opacity-0"}`}
              >
                Analyzing
              </span>
            </div>
            <div
              className={`flex min-h-11 items-center rounded-[10px] border bg-raised px-3 text-sm transition-[border-color,opacity] duration-300 ${
                phase === 1 ? "border-line/20" : "border-line/[0.06]"
              } ${clearing ? "opacity-40" : "opacity-100"}`}
            >
              <span className="text-bone">{SYMPTOMS.slice(0, showText)}</span>
              {phase <= 1 && <span className="caret ml-px inline-block h-4 w-px bg-bone" />}
              {phase === 0 && <span className="text-muted">Describe how you feel</span>}
            </div>
          </div>

          {/* Likely conditions */}
          <div
            className={`rounded-[10px] border border-line/[0.06] bg-canvas/50 p-4 transition-opacity duration-500 ${
              results || phase === 2 ? "opacity-100" : "opacity-40"
            }`}
          >
            <div className="mb-3 flex items-baseline justify-between">
              <span className="text-xs text-muted">Likely conditions</span>
              <span className="font-mono text-[11px] text-muted">Ensemble + LLM</span>
            </div>
            <ul className="space-y-2.5">
              {CONDITIONS.map((c, i) => (
                <li key={c.name} className="grid grid-cols-[104px_1fr_40px] items-center gap-3 text-[13px]">
                  <span className={i === 0 ? "text-bone" : "text-sub"}>{c.name}</span>
                  <span className="h-1 overflow-hidden rounded-full bg-line/[0.06]">
                    <span
                      className={`block h-full origin-left rounded-full ${i === 0 ? "bg-vermillion" : "bg-line/25"}`}
                      style={{
                        width: `${c.value}%`,
                        transform: results ? "scaleX(1)" : "scaleX(0)",
                        transition: `transform 900ms var(--ease) ${results ? i * 120 : 0}ms`,
                      }}
                    />
                  </span>
                  <span className={`text-right font-mono text-xs tabular-nums ${i === 0 ? "text-bone" : "text-muted"}`}>
                    <CountUp value={c.value} active={results} delay={i * 120} />
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-[11px] text-muted">Screening support, not a diagnosis</p>
          </div>

          {/* Nearest clinic + consult */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="hidden overflow-hidden rounded-[10px] border border-line/[0.06] bg-canvas/50 sm:block">
              <svg viewBox="0 0 240 104" className="block h-[104px] w-full">
                {/* streets */}
                <g stroke="rgb(239 233 222 / 0.06)" strokeWidth="6" fill="none" strokeLinecap="round">
                  <path d="M0 84 H240" />
                  <path d="M0 40 H240" />
                  <path d="M60 0 V104" />
                  <path d="M150 0 V104" />
                  <path d="M196 0 V104" />
                </g>
                <g stroke="rgb(239 233 222 / 0.035)" strokeWidth="2" fill="none">
                  <path d="M0 62 H240" />
                  <path d="M104 0 V104" />
                  <path d="M20 0 L120 104" />
                </g>
                {/* route */}
                <path
                  d="M32 84 H150 V40 H196"
                  fill="none"
                  stroke="#e0532f"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  pathLength={1}
                  strokeDasharray="1"
                  style={{
                    strokeDashoffset: route ? 0 : 1,
                    transition: route ? "stroke-dashoffset 1.3s var(--ease)" : "stroke-dashoffset 0.3s var(--ease)",
                  }}
                />
                {/* you */}
                <circle cx="32" cy="84" r="9" fill="#efe9de" opacity="0.12" className="live-ring" style={{ transformOrigin: "32px 84px" }} />
                <circle cx="32" cy="84" r="4" fill="#efe9de" />
                {/* clinic */}
                <g
                  style={{
                    opacity: route ? 1 : 0,
                    transform: route ? "translateY(0)" : "translateY(-6px)",
                    transition: `opacity 400ms var(--ease) ${route ? 900 : 0}ms, transform 400ms var(--ease) ${route ? 900 : 0}ms`,
                  }}
                >
                  <circle cx="196" cy="40" r="7" fill="#e0532f" />
                  <circle cx="196" cy="40" r="2.5" fill="#161513" />
                </g>
              </svg>
              <div className="flex items-baseline justify-between border-t border-line/[0.06] px-3 py-2.5">
                <span className="text-[13px] text-bone">City Care Clinic</span>
                <span className="font-mono text-[11px] tabular-nums text-muted">1.2 km · 6 min</span>
              </div>
            </div>

            <div
              className="flex flex-col justify-between rounded-[10px] border border-line/[0.06] bg-canvas/50 p-3"
              style={{
                opacity: consult ? 1 : 0.4,
                transform: consult ? "none" : "translateY(4px)",
                transition: "opacity 500ms var(--ease), transform 500ms var(--ease)",
              }}
            >
              <div>
                <div className="flex items-center gap-2 text-[13px] text-bone">
                  <Video className="h-4 w-4 text-sub" strokeWidth={1.5} />
                  Video consult
                </div>
                <p className="mt-1 font-mono text-[11px] text-muted">Today 4:30 PM · Google Meet</p>
              </div>
              <div className="relative mt-4 h-9 overflow-hidden rounded-[8px] text-[13px] font-medium">
                <span
                  className="absolute inset-0 grid place-items-center bg-bone text-canvas"
                  style={{
                    opacity: booked ? 0 : 1,
                    transition: "opacity 300ms var(--ease)",
                  }}
                >
                  Book consult
                </span>
                <span
                  className="absolute inset-0 flex items-center justify-center gap-1.5 border border-line/10 bg-raised text-bone"
                  style={{
                    opacity: booked ? 1 : 0,
                    transform: booked ? "none" : "translateY(6px)",
                    transition: "opacity 300ms var(--ease), transform 300ms var(--ease)",
                  }}
                >
                  <Check className="h-4 w-4 text-ember" strokeWidth={1.75} />
                  Booked
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
