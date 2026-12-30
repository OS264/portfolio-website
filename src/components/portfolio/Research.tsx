import { useState } from "react";
import { Plus } from "lucide-react";
import ArrowLink from "@/components/ui/ArrowLink";
import { PAPERS } from "@/content";

export default function Research({ id }: { id?: string }) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id={id} className="section container-page">
      <h2 className="section-title">Published research</h2>
      <ul className="mt-10 space-y-3 md:mt-14">
        {PAPERS.map((paper, i) => {
          const isOpen = open === i;
          return (
            <li
              key={paper.title}
              className={`rounded-[28px] transition-colors duration-300 ease-out ${isOpen ? "bg-lilac" : "bg-fog hover:bg-[#ebe8f3]"}`}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`paper-${i}`}
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="group grid w-full grid-cols-[1fr_auto] items-start gap-x-6 gap-y-2 rounded-[28px] p-6 text-left md:grid-cols-[150px_1fr_auto] md:p-8"
                >
                  <span className="text-base text-sub md:pt-1">{paper.url ? paper.year : `${paper.year}, under review`}</span>
                  <span className="col-span-2 row-start-2 max-w-[42ch] text-balance text-xl font-semibold leading-snug tracking-[-0.02em] md:col-span-1 md:row-start-auto md:text-2xl">
                    {paper.title}
                  </span>
                  <span
                    aria-hidden
                    className={`grid h-10 w-10 place-items-center rounded-full transition-[background-color,color,transform] duration-300 ease-out ${
                      isOpen ? "rotate-45 bg-grape text-white" : "bg-white group-hover:rotate-90"
                    }`}
                  >
                    <Plus className="h-5 w-5" />
                  </span>
                </button>
              </h3>
              <div id={`paper-${i}`} className="fold" data-open={isOpen}>
                <div>
                  <div className="px-6 pb-7 md:pb-9 md:pl-[206px] md:pr-24">
                    <p className="max-w-[66ch] text-pretty text-lg">{paper.abstract}</p>
                    <p className="mt-3 max-w-[66ch] text-base text-sub">
                      {paper.url ? "Published in" : "Submitted to"} {paper.journal}.
                    </p>
                    {paper.url && (
                      <div className="mt-6 pb-1">
                        <ArrowLink href={paper.url} about={paper.title}>
                          Read paper
                        </ArrowLink>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
