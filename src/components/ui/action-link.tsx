import type { AnchorHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils";

type ActionLinkProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "inverse" | "ghost";
  size?: "sm" | "md" | "lg";
  external?: boolean;
  className?: string;
} & Omit<
  AnchorHTMLAttributes<HTMLAnchorElement>,
  "href" | "className" | "children"
>;

export function ActionLink({
  href,
  children,
  variant = "secondary",
  size = "md",
  external = false,
  className,
  ...rest
}: ActionLinkProps) {
  const classes = cn(
    "btn",
    variant === "primary" && "btn--primary",
    variant === "secondary" && "btn--secondary",
    variant === "inverse" && "btn--inverse",
    variant === "ghost" && "btn--ghost",
    size === "sm" && "btn--sm",
    size === "lg" && "btn--lg",
    className,
  );

  if (external) {
    return (
      <a
        href={href}
        className={classes}
        target="_blank"
        rel="noopener noreferrer"
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
