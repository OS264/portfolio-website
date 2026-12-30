import { useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Check, Play, RotateCcw, X } from "lucide-react";
import { GITHUB } from "@/content";
import { countText } from "@/lib/count";

function Card({ name, language, children, demo, className = "bg-fog" }: { name: string; language: string; children: string; demo: ReactNode; className?: string }) {
  return (
    <li className={`flex flex-col rounded-[28px] p-6 md:p-7 ${className}`}>
      <div className="flex min-h-[190px] flex-1 flex-col justify-center pb-7">{demo}</div>
      <h3>
        <a
          href={`${GITHUB}/${name}`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex min-h-11 items-center gap-1.5 text-2xl font-semibold tracking-[-0.025em]"
        >
          {name}
          <ArrowUpRight
            aria-hidden
            className="h-5 w-5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
      </h3>
      <p className="text-pretty text-base opacity-80">
        {children} Written in {language}.
      </p>
    </li>
  );
}

function RunButton({ done, label, onClick }: { done: boolean; label: string; onClick: () => void }) {
  const Icon = done ? RotateCcw : Play;
  return (
    <button type="button" onClick={onClick} className="chip mt-5 inline-flex items-center gap-2 self-start bg-ink text-white hover:bg-grape">
      <Icon className="h-4 w-4" aria-hidden />
      {done ? "Reset" : label}
    </button>
  );
}

function TokenCount() {
  const [text, setText] = useState("Summarize this lab report in plain words.");
  const { words, characters, tokens } = countText(text);
  return (
    <div>
      <label htmlFor="tokencount" className="font-medium">
        Try it: type a prompt
      </label>
      <textarea
        id="tokencount"
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows={2}
        maxLength={2000}
        className="mt-2 w-full resize-none rounded-2xl bg-white p-4 outline-none ring-ink/0 transition-shadow duration-200 focus:ring-2 focus:ring-ink"
      />
      <dl className="mt-3 grid grid-cols-3 gap-3">
        {[
          ["Words", words],
          ["Characters", characters],
          ["Tokens (est.)", tokens],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-base">{label}</dt>
            <dd className="overflow-hidden text-4xl font-semibold tabular-nums tracking-[-0.03em]">
              <motion.span
                key={value}
                className="inline-block"
                initial={{ y: "45%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              >
                {value}
              </motion.span>
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

const PORTS = [22, 80, 443, 3000, 5432, 6379, 8000, 8080];
const OPEN_PORTS = new Set([80, 443, 5432]);

function PortCheck() {
  const [done, setDone] = useState(false);
  return (
    <>
      <ul className="grid grid-cols-4 gap-2">
        {PORTS.map((port, i) => {
          const open = done && OPEN_PORTS.has(port);
          return (
            <li
              key={port}
              className={`grid h-12 place-items-center rounded-xl text-base font-medium tabular-nums transition-[background-color,color,transform] duration-300 ease-out ${
                open ? "scale-105 bg-lime text-ink" : done ? "bg-white/10 text-white/70" : "bg-white/20"
              }`}
              style={{ transitionDelay: done ? `${i * 60}ms` : "0ms" }}
            >
              {port}
              {open && <span className="sr-only"> open</span>}
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        onClick={() => setDone(!done)}
        className="chip mt-5 inline-flex items-center gap-2 self-start bg-white text-ink hover:bg-lime"
      >
        {done ? <RotateCcw className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
        {done ? "Reset" : "Scan ports"}
      </button>
    </>
  );
}

const ENV = [
  { key: "DATABASE_URL", ok: true, note: "Set" },
  { key: "API_KEY", ok: false, note: "Missing" },
  { key: "PORT", ok: true, note: "Set" },
];

function EnvGuard() {
  const [done, setDone] = useState(false);
  return (
    <>
      <ul className="space-y-2">
        {ENV.map(({ key, ok, note }, i) => (
          <li key={key} className="flex h-10 items-center justify-between rounded-xl bg-white px-3 text-base font-medium">
            {key}
            <span
              className={`flex items-center gap-1 transition-[opacity,transform] duration-300 ease-out ${ok ? "text-sub" : "text-[#b3261e]"}`}
              style={{ opacity: done ? 1 : 0, transform: done ? "none" : "translateX(8px)", transitionDelay: done ? `${i * 120}ms` : "0ms" }}
              aria-hidden={!done}
            >
              {ok ? <Check className="h-4 w-4" aria-hidden /> : <X className="h-4 w-4" aria-hidden />}
              {note}
            </span>
          </li>
        ))}
      </ul>
      <RunButton done={done} label="Check file" onClick={() => setDone(!done)} />
    </>
  );
}

const FOLDERS = ["src", "node_modules", "docs", ".next", "__pycache__", "dist"];
const KEEP = new Set(["src", "docs"]);

function DevClean() {
  const [done, setDone] = useState(false);
  return (
    <>
      <motion.ul layout className="flex min-h-[92px] flex-wrap content-start gap-2">
        {FOLDERS.filter((f) => !done || KEEP.has(f)).map((folder) => (
          <motion.li
            layout
            key={folder}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: "spring", stiffness: 420, damping: 30 }}
            className={`flex h-10 items-center rounded-xl px-3 text-base font-medium ${KEEP.has(folder) ? "bg-white" : "bg-peach"}`}
          >
            {folder}
          </motion.li>
        ))}
      </motion.ul>
      <RunButton done={done} label="Clean up" onClick={() => setDone(!done)} />
    </>
  );
}

const LABELS = ["good first issue", "help wanted"];
const ISSUES = [
  { title: "Add dark mode to the docs", label: 0 },
  { title: "Fix a typo in the setup guide", label: 0 },
  { title: "Support Windows paths", label: 1 },
  { title: "Write tests for the parser", label: 1 },
];

function OssScout() {
  const [label, setLabel] = useState(0);
  return (
    <>
      <div role="group" aria-label="Filter sample issues" className="flex flex-wrap gap-2">
        {LABELS.map((l, i) => (
          <button
            key={l}
            type="button"
            aria-pressed={label === i}
            onClick={() => setLabel(i)}
            className={`chip ${label === i ? "bg-grape text-white" : "bg-white hover:bg-lilac"}`}
          >
            {l}
          </button>
        ))}
      </div>
      <ul className="mt-4 space-y-2">
        {ISSUES.filter((i) => i.label === label).map((issue, i) => (
          <motion.li
            key={issue.title}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: "spring", stiffness: 420, damping: 34, delay: i * 0.05 }}
            className="flex h-11 items-center rounded-xl bg-white px-4 text-base font-medium"
          >
            <span className="truncate">{issue.title}</span>
          </motion.li>
        ))}
      </ul>
    </>
  );
}

function Cohorts() {
  const [hot, setHot] = useState<number | null>(null);
  return (
    <div aria-hidden className="space-y-1.5" onPointerLeave={() => setHot(null)}>
      {[6, 5, 4, 3, 2].map((cells, row) => (
        <div key={cells} className="grid grid-cols-6 gap-1.5" onPointerEnter={() => setHot(row)}>
          {Array.from({ length: cells }, (_, col) => (
            <span
              key={col}
              className="h-7 rounded-lg bg-grape transition-opacity duration-300"
              style={{ opacity: (hot === null || hot === row ? 1 : 0.3) * Math.max(0.12, 1 - col * 0.17 - row * 0.03) }}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

export default function Tools({ id }: { id?: string }) {
  return (
    <section id={id} className="section container-page">
      <h2 className="section-title">Small tools, open source</h2>
      <p className="mt-4 max-w-[56ch] text-lg text-sub">
        Command-line tools for everyday developer problems. The previews below run in your browser with sample data.
      </p>
      <ul className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2 lg:grid-cols-6 [&>li:nth-child(-n+2)]:lg:col-span-3 [&>li]:lg:col-span-2">
        <Card name="tokencount" language="Python" demo={<TokenCount />} className="bg-lime">
          Counts words and estimates tokens and cost before you send a prompt.
        </Card>
        <Card name="portcheck" language="Go" demo={<PortCheck />} className="on-dark bg-grape text-white">
          Scans TCP ports in parallel and measures how fast each one answers.
        </Card>
        <Card name="envguard" language="Rust" demo={<EnvGuard />}>
          Compares .env with .env.example and catches mistakes before you deploy.
        </Card>
        <Card name="devclean" language="Bash" demo={<DevClean />}>
          Finds old build folders and caches, and frees the space safely.
        </Card>
        <Card name="oss-scout" language="Python" demo={<OssScout />}>
          Finds beginner-friendly GitHub issues that few people have picked up.
        </Card>
        <li className="grid items-center gap-8 rounded-[28px] bg-lilac p-6 md:col-span-2 md:grid-cols-2 md:p-9 lg:!col-span-6">
          <div>
            <h3>
              <a
                href={`${GITHUB}/pg-analytics-kit`}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-1.5 text-2xl font-semibold tracking-[-0.025em]"
              >
                pg-analytics-kit
                <ArrowUpRight
                  aria-hidden
                  className="h-5 w-5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </h3>
            <p className="max-w-[46ch] text-pretty text-base opacity-80">
              PostgreSQL scripts for cohort retention, conversion funnels, active users and database health checks.
            </p>
          </div>
          <Cohorts />
        </li>
      </ul>
    </section>
  );
}
