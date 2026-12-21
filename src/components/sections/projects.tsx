import { ProjectList } from "@/components/projects/project-list";
import { SectionHeading } from "@/components/ui/section-heading";
import { projects } from "@/data/site";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-b-[3px] border-black"
    >
      <SectionHeading
        index="04"
        eyebrow="Selected work"
        title="Projects built end to end."
        description="Three systems spanning healthcare AI, real-time communication, and applied machine learning."
        titleId="projects-title"
      />

      <ProjectList projects={projects} />
    </section>
  );
}
