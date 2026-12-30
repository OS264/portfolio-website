import * as Dialog from "@radix-ui/react-dialog";
import { Command } from "cmdk";
import { ArrowUpRight, Check, Copy, Github, Hash, Linkedin, type LucideIcon } from "lucide-react";
import { GITHUB, LINKEDIN } from "@/content";
import { useCopyEmail } from "@/hooks/use-copy-email";
import { SECTIONS } from "./sections";

type Props = { open: boolean; onOpenChange: (open: boolean) => void };

function Item({ icon: Icon, label, onSelect, external }: { icon: LucideIcon; label: string; onSelect: () => void; external?: boolean }) {
  return (
    <Command.Item
      value={label}
      onSelect={onSelect}
      className="flex h-12 cursor-pointer items-center gap-3 rounded-xl px-3 font-medium transition-colors duration-100 data-[selected=true]:bg-lilac"
    >
      <Icon className="h-[18px] w-[18px] text-grape" aria-hidden />
      {label}
      {external && <ArrowUpRight className="ml-auto h-4 w-4 text-sub" aria-hidden />}
    </Command.Item>
  );
}

export default function CommandMenu({ open, onOpenChange }: Props) {
  const { copied, copy } = useCopyEmail();
  const visit = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[60] bg-ink/40 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-x-4 top-[14vh] z-[70] mx-auto max-w-[540px] overflow-hidden rounded-3xl bg-white shadow-[0_30px_80px_-20px_rgb(23_19_31/0.5)] duration-200 data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          <Dialog.Title className="sr-only">Menu</Dialog.Title>
          <Command loop>
            <Command.Input
              placeholder="Where to?"
              aria-label="Search the menu"
              className="h-16 w-full border-b bg-transparent px-6 text-lg outline-none placeholder:text-sub"
            />
            <Command.List className="max-h-[56vh] overflow-y-auto p-3">
              <Command.Empty className="px-3 py-8 text-center text-sub">No match. Try "research" or "email".</Command.Empty>
              {SECTIONS.map((s) => (
                <Item
                  key={s.id}
                  icon={Hash}
                  label={s.label}
                  onSelect={() => {
                    onOpenChange(false);
                    // Wait for the dialog to give scrolling back to the page
                    window.setTimeout(() => document.getElementById(s.id)?.scrollIntoView(), 60);
                  }}
                />
              ))}
              <Item icon={copied ? Check : Copy} label={copied ? "Email copied" : "Copy email"} onSelect={copy} />
              <Item icon={Github} label="GitHub" onSelect={() => visit(GITHUB)} external />
              <Item icon={Linkedin} label="LinkedIn" onSelect={() => visit(LINKEDIN)} external />
            </Command.List>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
