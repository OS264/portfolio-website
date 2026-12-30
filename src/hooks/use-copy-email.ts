import { useCallback, useEffect, useRef, useState } from "react";
import { EMAIL } from "@/content";

/** Copies the email address, or opens the mail app when the clipboard is blocked */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  }, []);

  return { copied, copy };
}
