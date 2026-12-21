import { StatusChip, TechChip } from "@/components/ui/chip";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { experience } from "@/data/site";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="on-dark border-b-[5px] border-black bg-black text-white"
    >
      <SectionHeading
        invert
        index="03"
        eyebrow="Experience"
        title="Building in production."
        description="Hands-on product work across chat, fitness tracking, and the systems behind them."
        titleId="experience-title"
      />

      <div className="p-5 md:p-8 lg:p-10">
        <Reveal>
          <div className="grid border-[3px] border-white lg:grid-cols-12">
            <div className="flex flex-col border-b-[3px] border-white p-5 md:p-8 lg:col-span-4 lg:border-b-0 lg:border-r-[3px]">
              <div>
                <StatusChip>{experience.type}</StatusChip>
              </div>

              <h3 className="mt-8 font-display text-4xl uppercase leading-[0.95] md:text-5xl">
                {experience.company}
              </h3>
              <p className="mt-3 font-mono text-xs uppercase leading-relaxed tracking-[0.12em]">
                {experience.role}
              </p>

              <dl className="mt-8 space-y-3 border-t-[3px] border-white pt-5 font-mono text-[11px] uppercase tracking-[0.08em]">
                <div className="flex justify-between gap-4">
                  <dt>Location</dt>
                  <dd className="text-right">{experience.location}</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt>Duration</dt>
                  <dd className="text-right">{experience.period}</dd>
                </div>
              </dl>

              <div className="mt-8">
                <p className="section-kicker">Working with</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <li key={technology}>
                      <TechChip dark>{technology}</TechChip>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="lg:col-span-8">
              <p className="border-b-[3px] border-white p-5 text-lg leading-relaxed md:p-8 md:text-xl">
                {experience.summary}
              </p>

              <ol className="divide-y-[3px] divide-white">
                {experience.contributions.map((contribution, index) => (
                  <li key={contribution}>
                    <div className="hover-row hover-row--light grid grid-cols-[32px_1fr] gap-3 p-5 md:grid-cols-[52px_1fr] md:gap-5 md:p-8">
                      <span className="font-mono text-[10px] leading-relaxed">
                        0{index + 1}
                      </span>
                      <p className="text-base leading-relaxed md:text-[17px]">
                        {contribution}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
