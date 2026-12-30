import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import Magnetic from "@/components/ui/Magnetic";
import { EMAIL, GITHUB, LINKEDIN } from "@/content";
import { useCopyEmail } from "@/hooks/use-copy-email";

export default function Contact({ id }: { id?: string }) {
  const { copied, copy } = useCopyEmail();
  const Icon = copied ? Check : Copy;

  return (
    <section id={id} className="section container-page">
      <div className="on-dark rounded-[32px] bg-grape px-6 py-16 text-white md:px-12 md:py-24">
        <h2 className="max-w-[14ch] text-balance text-[clamp(2.6rem,6.6vw,5.75rem)] font-semibold leading-[1] tracking-[-0.045em]">
          Have something to build?
        </h2>
        <p className="mt-6 text-xl">I'm open to new roles. Email is the fastest way to reach me.</p>

        <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-4">
          <Magnetic>
            <button
              type="button"
              onClick={copy}
              className="flex min-h-16 max-w-full items-center gap-3 rounded-full bg-lime py-2 pl-6 pr-2 text-[clamp(1rem,4.3vw,1.5rem)] font-semibold tracking-[-0.02em] text-ink transition-[background-color,transform] duration-200 hover:bg-white active:scale-[0.97] sm:gap-5 sm:pl-8"
            >
              {EMAIL}
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-ink text-white">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.span
                    key={copied ? "check" : "copy"}
                    initial={{ scale: 0, rotate: -50 }}
                    animate={{ scale: 1, rotate: 0 }}
                    exit={{ scale: 0, rotate: 50 }}
                    transition={{ type: "spring", stiffness: 480, damping: 24 }}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </motion.span>
                </AnimatePresence>
              </span>
              <span className="sr-only">Copy email address</span>
            </button>
          </Magnetic>
          <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link">
            <Github className="h-[18px] w-[18px]" aria-hidden />
            <span>GitHub</span>
          </a>
          <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="link">
            <Linkedin className="h-[18px] w-[18px]" aria-hidden />
            <span>LinkedIn</span>
          </a>
        </div>
        <p aria-live="polite" className="mt-4 min-h-7">
          {copied && "Copied to your clipboard"}
        </p>
      </div>
    </section>
  );
}
