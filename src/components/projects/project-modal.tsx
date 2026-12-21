"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { useEffect, useRef } from "react";

import { StatusChip, TechChip } from "@/components/ui/chip";
import type { Project } from "@/data/site";

type ProjectModalProps = {
  project: Project | null;
  onClose: () => void;
};

const iconProps = {
  "aria-hidden": true,
  size: 14,
  strokeWidth: 2.5,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
} as const;

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeRef.current?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const activeElement = document.activeElement;

      if (event.shiftKey) {
        if (activeElement === first || !panel.contains(activeElement)) {
          event.preventDefault();
          last.focus();
        }
      } else if (activeElement === last || !panel.contains(activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="project-modal"
          role="presentation"
          className="fixed inset-0 z-[100] flex items-stretch justify-center bg-black/80 md:items-center md:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.18 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            className="relative flex h-full w-full flex-col border-[5px] border-black bg-white md:h-auto md:max-h-[88vh] md:max-w-4xl"
            initial={reduceMotion ? false : { y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { y: 16, opacity: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.22,
              ease: [0.22, 1, 0.36, 1] as const,
            }}
          >
            <header className="on-dark flex shrink-0 items-start justify-between gap-4 border-b-[3px] border-black bg-black p-5 text-white md:p-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-3">
                  <StatusChip>{project.category}</StatusChip>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                    Project {project.index}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="mt-4 font-display text-3xl uppercase leading-[0.95] md:text-5xl"
                >
                  {project.title}
                </h2>
                <p className="mt-2 font-mono text-[11px] uppercase leading-relaxed tracking-[0.1em]">
                  {project.subtitle}
                </p>
              </div>

              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="btn btn--inverse btn--sm shrink-0"
              >
                <X {...iconProps} size={16} />
                Close
              </button>
            </header>

            <div className="min-h-0 flex-1 overflow-y-auto p-5 md:p-8">
              <div className="grid gap-8 lg:grid-cols-[1fr_240px]">
                <div>
                  <h3 className="font-display text-xl uppercase leading-none">
                    Overview
                  </h3>
                  <p className="mt-3 leading-relaxed">{project.overview}</p>

                  <h3 className="mt-8 font-display text-xl uppercase leading-none">
                    What I built
                  </h3>
                  <ul className="mt-3 divide-y-[3px] divide-black border-y-[3px] border-black">
                    {project.features.map((feature, index) => (
                      <li
                        key={feature}
                        className="grid grid-cols-[28px_1fr] gap-3 py-3"
                      >
                        <span className="font-mono text-[10px] leading-relaxed">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-[15px] leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <aside className="border-t-[3px] border-black pt-5 lg:border-l-[3px] lg:border-t-0 lg:pl-6 lg:pt-0">
                  <p className="section-kicker">Timeline</p>
                  <p className="mt-2 font-mono text-xs leading-relaxed">
                    {project.timeline}
                  </p>

                  <p className="section-kicker mt-6">Stack</p>
                  <ul className="mt-2 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <li key={technology}>
                        <TechChip>{technology}</TechChip>
                      </li>
                    ))}
                  </ul>

                  <p className="section-kicker mt-6">Links</p>
                  <ul className="mt-3 space-y-3">
                    {project.githubUrl ? (
                      <li>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em]"
                        >
                          GitHub <ArrowUpRight {...iconProps} />
                        </a>
                      </li>
                    ) : (
                      <li className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#767676]">
                        GitHub — add link
                      </li>
                    )}

                    {project.liveUrl ? (
                      <li>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em]"
                        >
                          Live demo <ArrowUpRight {...iconProps} />
                        </a>
                      </li>
                    ) : (
                      <li className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-[#767676]">
                        Live demo — not published
                      </li>
                    )}
                  </ul>
                </aside>
              </div>
            </div>

            <footer className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t-[3px] border-black p-4 md:px-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em]">
                Press ESC to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="btn btn--primary btn--sm"
              >
                Close
              </button>
            </footer>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
