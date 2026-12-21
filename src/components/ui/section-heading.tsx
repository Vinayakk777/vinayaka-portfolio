import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  invert?: boolean;
  titleId?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  invert = false,
  titleId,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "border-b-[3px]",
        invert ? "border-white" : "border-black",
      )}
    >
      <div className="grid lg:grid-cols-12">
        <div
          className={cn(
            "flex items-start justify-between gap-4 p-5 md:p-8 lg:col-span-3 lg:min-h-[196px] lg:flex-col lg:justify-between lg:border-r-[3px] lg:py-10",
            invert ? "border-white" : "border-black",
          )}
        >
          <p className="section-kicker">{eyebrow}</p>
          <p className="section-index" aria-hidden="true">
            {index}
          </p>
        </div>

        <div className="p-5 md:p-8 lg:col-span-9 lg:p-10">
          <h2 id={titleId} className="section-title">
            {title}
          </h2>
          {description ? (
            <p
              className={cn(
                "mt-4 max-w-2xl font-mono text-xs leading-relaxed md:text-sm",
                invert ? "text-white" : "text-black",
              )}
            >
              {description}
            </p>
          ) : null}
        </div>
      </div>
    </div>
  );
}
