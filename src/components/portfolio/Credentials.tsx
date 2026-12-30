import { useState } from "react";
import ArrowLink from "@/components/ui/ArrowLink";
import { AZURE_CERT, CERTIFICATIONS, SKILL_LENSES, SKILLS } from "@/content";

export default function Credentials({ id }: { id?: string }) {
  const [lens, setLens] = useState<number | null>(null);
  const lit = lens === null ? null : SKILL_LENSES[lens];

  return (
    <section id={id} className="section container-page">
      <h2 className="section-title">Skills and certifications</h2>

      <div role="group" aria-label="Highlight the skills behind" className="mt-8 flex flex-wrap items-center gap-2 md:mt-10">
        <span aria-hidden className="mr-2 w-full text-sub sm:w-auto">
          Show what went into
        </span>
        {SKILL_LENSES.map((item, i) => (
          <button
            key={item.title}
            type="button"
            aria-pressed={lens === i}
            onClick={() => setLens(lens === i ? null : i)}
            className={`chip ${lens === i ? "bg-ink text-white" : "bg-fog hover:bg-lilac"}`}
          >
            {item.title}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {SKILLS.map((group) => (
          <div key={group.title}>
            <h3 className="text-base text-sub">{group.title}</h3>
            <ul className="mt-3 space-y-1.5">
              {group.skills.map((skill, i) => {
                const on = lit?.skills.includes(skill);
                return (
                  <li key={skill} className={`text-xl font-medium tracking-[-0.015em] transition-opacity duration-300 ${lit && !on ? "opacity-60" : ""}`}>
                    <span
                      className="-mx-2 inline-block rounded-lg bg-gradient-to-r from-lime to-lime bg-no-repeat px-2 py-0.5 transition-[background-size] duration-500 ease-out"
                      style={{ backgroundSize: on ? "100% 100%" : "0% 100%", transitionDelay: on ? `${i * 25}ms` : "0ms" }}
                    >
                      {skill}
                      {on && <span className="sr-only"> (used in {lit?.title})</span>}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-20 grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        <div className="flex flex-col items-start justify-between gap-10 rounded-[28px] bg-lime p-7 md:p-9">
          <div>
            <p className="text-lg">{AZURE_CERT.issuer}</p>
            <h3 className="mt-2 text-balance text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-4xl">{AZURE_CERT.title}</h3>
          </div>
          <ArrowLink href={AZURE_CERT.url}>Verify certificate</ArrowLink>
        </div>
        <ul className="grid content-center gap-x-10 gap-y-7 rounded-[28px] bg-fog p-7 sm:grid-cols-2 md:p-9">
          {CERTIFICATIONS.map((cert) => (
            <li key={cert.title}>
              <p className="text-lg font-semibold leading-snug tracking-[-0.015em]">{cert.title}</p>
              <p className="text-base text-sub">{cert.issuer}, 2025</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
