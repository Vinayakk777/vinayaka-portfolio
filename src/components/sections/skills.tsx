import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/site";

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="border-b-[3px] border-black"
    >
      <SectionHeading
        index="02"
        eyebrow="Technical skills"
        title="A stack built for end-to-end."
        description="From data and model evaluation to APIs, auth, databases, and the interface on top."
        titleId="skills-title"
      />

      <div className="grid gap-5 p-5 md:grid-cols-12 md:p-8 lg:p-10">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.title}
            delay={(index % 2) * 0.06}
            className={group.span}
          >
            <div className="flex h-full flex-col border-[3px] border-black bg-white p-5 text-black transition-colors duration-200 hover:bg-black hover:text-white md:p-6">
              <div className="flex items-baseline justify-between gap-4 border-b-[3px] border-current pb-4">
                <h3 className="font-display text-2xl uppercase leading-none md:text-[28px]">
                  {group.title}
                </h3>
                <span className="font-mono text-[10px]">{group.index}</span>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="chip chip--current">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
