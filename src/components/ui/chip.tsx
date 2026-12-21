import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function TechChip({
  children,
  dark = false,
  className,
}: {
  children: ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("chip", dark && "chip--dark", className)}>
      {children}
    </span>
  );
}

export function StatusChip({
  children,
  tone = "default",
  className,
}: {
  children: ReactNode;
  tone?: "default" | "success" | "warning" | "error";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "status-chip",
        tone === "success" && "status-chip--success",
        tone === "warning" && "status-chip--warning",
        tone === "error" && "status-chip--error",
        className,
      )}
    >
      {children}
    </span>
  );
}
