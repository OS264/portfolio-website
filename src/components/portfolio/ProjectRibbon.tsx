import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import home from "@/assets/work/home.webp";
import symptoms from "@/assets/work/symptoms.webp";
import chat from "@/assets/work/chat.webp";
import report from "@/assets/work/report.webp";
import { createRibbon } from "./ribbon";

const SCREENS = [
  { src: home, title: "HealthCare AI", screen: "home", target: "healthcare-ai" },
  { src: symptoms, title: "HealthCare AI, symptoms", screen: "symptom picker", target: "healthcare-ai" },
  { src: chat, title: "HealthCare AI, questions", screen: "answers", target: "healthcare-ai" },
  { src: report, title: "HealthCare AI, lab reports", screen: "lab report", target: "healthcare-ai" },
];

const WIDTH = 1280;
const HEIGHT = 900;

/** The screenshot with its title painted on, so the title bends with the card */
async function paint({ src, title }: (typeof SCREENS)[number]) {
  const image = new Image();
  image.src = src;
  await Promise.all([image.decode(), document.fonts.load("600 46px 'Host Grotesk'").catch(() => [])]);
  const canvas = document.createElement("canvas");
  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const c = canvas.getContext("2d")!;
  c.drawImage(image, 0, 0, WIDTH, HEIGHT);
  const fade = c.createLinearGradient(0, HEIGHT - 300, 0, HEIGHT);
  fade.addColorStop(0, "rgb(23 19 31 / 0)");
  fade.addColorStop(0.6, "rgb(23 19 31 / 0.9)");
  fade.addColorStop(1, "rgb(23 19 31 / 0.98)");
  c.fillStyle = fade;
  c.fillRect(0, HEIGHT - 300, WIDTH, 300);
  c.fillStyle = "#fff";
  c.font = "600 46px 'Host Grotesk', sans-serif";
  c.fillText(title, 48, HEIGHT - 50);
  return canvas;
}

const goTo = (id: string) => document.getElementById(id)?.scrollIntoView();

/** Plain sideways row, for reduced motion and browsers without WebGL */
function FlatRow() {
  return (
    <ul className="flex snap-x gap-4 overflow-x-auto px-5 pb-4 md:px-8">
      {SCREENS.map((s) => (
        <li key={s.src} className="w-[78vw] max-w-[640px] flex-none snap-center">
          <a href={`#${s.target}`} className="block">
            <img
              src={s.src}
              alt={`${s.title.split(",")[0]}, ${s.screen} screen`}
              width={WIDTH}
              height={HEIGHT}
              className="h-auto w-full rounded-2xl"
            />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function ProjectRibbon() {
  const reduced = useReducedMotion();
  const [unsupported, setUnsupported] = useState(false);
  const flat = reduced || unsupported;
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stepRef = useRef<(direction: number) => void>(() => {});

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (flat || !track || !stage || !canvas) return;
    const ribbon = createRibbon(canvas, SCREENS.length);
    if (!ribbon) {
      setUnsupported(true);
      return;
    }

    let alive = true;
    let visible = false;
    let frame = 0;
    let last = 0;
    let pitch = 1;
    let pushed = 0; // moved by hand: dragging and the arrow buttons
    let current = 0;
    let bend = 0;

    // Page scroll carries the strip. Zero is the moment the stage pins.
    const target = () => {
      const top = parseFloat(getComputedStyle(stage).top) || 0;
      return top - track.getBoundingClientRect().top + pushed;
    };

    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05) || 0.016;
      last = now;
      const goal = target();
      const before = current;
      current += (goal - current) * (1 - Math.exp(-dt * 7));
      const speed = Math.max(-1, Math.min(1, (current - before) / dt / 2600));
      bend += (speed - bend) * (1 - Math.exp(-dt * 6));
      const settled = Math.abs(goal - current) < 0.1 && Math.abs(bend) < 0.002;
      if (settled) {
        current = goal;
        bend = 0;
      }
      ribbon.draw(current, bend);
      frame = visible && !settled ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const resize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      const cardWidth = Math.min((height * 0.74 * WIDTH) / HEIGHT, width * 0.78);
      const gap = Math.max(8, cardWidth * 0.02);
      const nextPitch = cardWidth + gap;
      pushed *= nextPitch / pitch;
      pitch = nextPitch;
      ribbon.resize(
        { width, height, cardWidth, cardHeight: (cardWidth * HEIGHT) / WIDTH, gap },
        Math.min(window.devicePixelRatio, 2),
      );
      current = target();
      ribbon.draw(current, bend);
    };
    const sizes = new ResizeObserver(resize);
    sizes.observe(canvas);

    const sight = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        current = Math.abs(target() - current) > pitch * 2 ? target() : current;
        wake();
      }
    });
    sight.observe(canvas);

    SCREENS.forEach((screen, i) => {
      paint(screen).then(
        (image) => {
          if (!alive) return;
          ribbon.setImage(i, image);
          ribbon.draw(current, bend);
        },
        () => {},
      );
    });

    stepRef.current = (direction) => {
      const goal = target();
      pushed += (Math.round(goal / pitch) + direction) * pitch - goal;
      wake();
    };

    const under = (e: PointerEvent) => {
      const box = canvas.getBoundingClientRect();
      return ribbon.hit(e.clientX - box.left - box.width / 2, e.clientY - box.top - box.height / 2);
    };
    let drag: { x: number; moved: number; speed: number; time: number } | null = null;
    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, moved: 0, speed: 0, time: e.timeStamp };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) {
        canvas.style.cursor = under(e) < 0 ? "grab" : "pointer";
        return;
      }
      const dx = drag.x - e.clientX;
      drag.moved += Math.abs(dx);
      drag.speed = dx / Math.max(e.timeStamp - drag.time, 1);
      drag.x = e.clientX;
      drag.time = e.timeStamp;
      if (drag.moved > 6) canvas.style.cursor = "grabbing";
      pushed += dx * 1.3;
      wake();
    };
    const up = (e: PointerEvent) => {
      if (!drag) return;
      if (drag.moved <= 6) {
        const card = under(e);
        if (card >= 0) goTo(SCREENS[card].target);
      } else if (e.timeStamp - drag.time < 80) {
        pushed += Math.max(-1.5 * pitch, Math.min(1.5 * pitch, drag.speed * 260));
      }
      drag = null;
      canvas.style.cursor = "grab";
      wake();
    };
    const cancel = () => (drag = null);
    const lost = () => setUnsupported(true);

    window.addEventListener("scroll", wake, { passive: true });
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", cancel);
    canvas.addEventListener("webglcontextlost", lost);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      sizes.disconnect();
      sight.disconnect();
      window.removeEventListener("scroll", wake);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", cancel);
      canvas.removeEventListener("webglcontextlost", lost);
      ribbon.destroy();
    };
  }, [flat]);

  if (flat) return <FlatRow />;

  return (
    <div ref={trackRef} className="ribbon-track">
      <div ref={stageRef} className="ribbon-stage">
        <canvas
          ref={canvasRef}
          role="img"
          aria-label="Screenshots of HealthCare AI"
          className="block min-h-0 w-full flex-1 cursor-grab select-none"
          style={{ touchAction: "pan-y" }}
        />
        <div className="flex h-16 flex-none items-end justify-center gap-2">
          {[
            { label: "Previous screen", direction: -1, Icon: ArrowLeft },
            { label: "Next screen", direction: 1, Icon: ArrowRight },
          ].map(({ label, direction, Icon }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              title={label}
              onClick={() => stepRef.current(direction)}
              className="btn w-12 bg-fog px-0 text-ink hover:bg-ink hover:text-white"
            >
              <Icon className="h-5 w-5" aria-hidden />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
