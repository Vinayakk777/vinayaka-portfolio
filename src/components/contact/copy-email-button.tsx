"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function CopyEmailButton({ className }: { className?: string }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn("btn btn--secondary btn--sm", className)}
      aria-label={
        copied
          ? "Email address copied to clipboard"
          : "Copy email address to clipboard"
      }
    >
      {copied ? (
        <Check
          aria-hidden="true"
          size={14}
          strokeWidth={2.5}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      ) : (
        <Copy
          aria-hidden="true"
          size={14}
          strokeWidth={2.5}
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      )}
      {copied ? "Copied" : "Copy email"}
    </button>
  );
}
