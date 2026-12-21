"use client";

import { ArrowUpRight } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { ProjectModal } from "@/components/projects/project-modal";
import { StatusChip, TechChip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import type { Project } from "@/data/site";

type ProjectListProps = {
  projects: Project[];
};

const iconProps = {
  "aria-hidden": true,
  size: 14,
  strokeWidth: 2.5,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
} as const;

export function ProjectList({ projects }: ProjectListProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const hasOpenedRef = useRef(false);

  const openProject = useCallback(
    (project: Project, trigger: HTMLButtonElement) => {
      triggerRef.current = trigger;
      hasOpenedRef.current = true;
      setActiveProject(project);
    },
    [],
  );

  const closeProject = useCallback(() => {
    setActiveProject(null);
  }, []);

  useEffect(() => {
    if (activeProject === null && hasOpenedRef.current) {
      hasOpenedRef.current = false;
      triggerRef.current?.focus();
    }
  }, [activeProject]);

  return (
    <>
      <div className="grid gap-10 p-5 md:p-8 lg:p-10">
        {projects.map((project, index) => (
          <Reveal key={project.slug} delay={index * 0.08}>
            <ProjectCard
              project={project}
              total={projects.length}
              onOpen={openProject}
            />
          </Reveal>
        ))}
      </div>

      <ProjectModal project={activeProject} onClose={closeProject} />
    </>
  );
}

function ProjectCard({
  project,
  total,
  onOpen,
}: {
  project: Project;
  total: number;
  onOpen: (project: Project, trigger: HTMLButtonElement) => void;
}) {
  const titleId = `project-${project.slug}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className="group border-[3px] border-black bg-white"
    >
      <div className="grid border-b-[3px] border-black md:grid-cols-12">
        <div className="flex items-center justify-between border-b-[3px] border-black p-4 transition-colors duration-200 group-hover:bg-black group-hover:text-white md:col-span-1 md:flex-col md:items-start md:border-b-0 md:border-r-[3px] md:p-5">
          <span className="font-mono text-xs">{project.index}</span>
          <span className="font-mono text-[9px] tracking-[0.16em]">
            / {String(total).padStart(2, "0")}
          </span>
        </div>

        <div className="p-5 md:col-span-8 md:p-7">
          <div className="flex flex-wrap items-center gap-3">
            <StatusChip>{project.category}</StatusChip>
          </div>

          <h3
            id={titleId}
            className="mt-4 font-display text-4xl uppercase leading-[0.95] md:text-5xl lg:text-6xl"
          >
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={(event) => onOpen(project, event.currentTarget)}
              className="text-left decoration-[3px] underline-offset-[10px] hover:underline focus-visible:underline"
            >
              {project.title}
            </button>
          </h3>

          <p className="mt-3 font-mono text-[11px] uppercase leading-relaxed tracking-[0.12em] md:text-xs">
            {project.subtitle}
          </p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t-[3px] border-black p-5 md:col-span-3 md:flex-col md:items-start md:justify-between md:border-l-[3px] md:border-t-0 md:p-6">
          <span className="section-kicker">Timeline</span>
          <span className="font-mono text-xs leading-relaxed">
            {project.timeline}
          </span>
        </div>
      </div>

      <div className="grid lg:grid-cols-12">
        <div className="border-b-[3px] border-black p-5 md:p-7 lg:col-span-7 lg:border-b-0 lg:border-r-[3px]">
          <p className="text-base leading-relaxed md:text-[17px]">
            {project.description}
          </p>

          <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2 font-mono text-[11px] leading-relaxed"
              >
                <span aria-hidden="true" className="shrink-0">
                  +
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <button
            type="button"
            aria-haspopup="dialog"
            onClick={(event) => onOpen(project, event.currentTarget)}
            className="btn btn--secondary btn--sm mt-7"
          >
            View details <span aria-hidden="true">→</span>
          </button>
        </div>

        <div className="flex flex-col p-5 md:p-7 lg:col-span-5">
          <p className="section-kicker">Technology</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <li key={technology}>
                <TechChip>{technology}</TechChip>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t-[3px] border-black pt-5 lg:mt-auto">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em]"
              >
                GitHub <ArrowUpRight {...iconProps} />
              </a>
            ) : (
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#767676]">
                GitHub — add link
              </span>
            )}

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.1em]"
              >
                Live demo <ArrowUpRight {...iconProps} />
              </a>
            ) : (
              <span className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.1em] text-[#767676]">
                Live demo — not published
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
