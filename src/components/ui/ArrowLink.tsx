import { ArrowUpRight } from "lucide-react";

type Props = { href: string; children: string; about?: string; className?: string };

/** External link button. On hover the arrow flies out and a new one follows it in. */
export default function ArrowLink({ href, children, about, className = "bg-ink text-white hover:bg-grape" }: Props) {
  const arrow = "h-5 w-5 transition-transform duration-300 ease-out";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={about ? `${children}: ${about}` : undefined}
      className={`btn group/arrow ${className}`}
    >
      {children}
      <span aria-hidden className="relative h-5 w-5 overflow-hidden">
        <ArrowUpRight className={`${arrow} group-hover/arrow:-translate-y-full group-hover/arrow:translate-x-full`} />
        <ArrowUpRight
          className={`${arrow} absolute inset-0 -translate-x-full translate-y-full group-hover/arrow:translate-x-0 group-hover/arrow:translate-y-0`}
        />
      </span>
    </a>
  );
}
