import { ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { certifications, education } from "@/data/site";

export function Credentials() {
  return (
    <section
      id="credentials"
      aria-labelledby="credentials-title"
      className="border-b-[3px] border-black"
    >
      <SectionHeading
        index="05"
        eyebrow="Credentials"
        title="Certifications & education."
        description="Formal training in AI engineering, generative AI, and web development — alongside a design-led computer science degree."
        titleId="credentials-title"
      />

      <div className="grid gap-8 p-5 md:p-8 lg:grid-cols-12 lg:p-10">
        <Reveal className="lg:col-span-7">
          <div className="border-[3px] border-black">
            <div className="flex items-center justify-between gap-4 border-b-[3px] border-black bg-black px-5 py-4 text-white md:px-6">
              <h3 className="font-display text-xl uppercase leading-none md:text-2xl">
                Certifications
              </h3>
              <span className="font-mono text-[10px] tracking-[0.14em]">
                {String(certifications.length).padStart(2, "0")} / COURSES
              </span>
            </div>

            <ul className="divide-y-[3px] divide-black">
              {certifications.map((certification, index) => (
                <li key={certification.name}>
                  <a
                    href={certification.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover-row flex items-center justify-between gap-4 p-5 md:p-6"
                  >
                    <span className="flex min-w-0 items-baseline gap-4 md:gap-6">
                      <span className="font-mono text-[10px]">
                        0{index + 1}
                      </span>
                      <span>
                        <span className="block font-display text-lg uppercase leading-tight md:text-2xl">
                          {certification.name}
                        </span>
                        <span className="mt-2 block font-mono text-[10px] uppercase tracking-[0.14em]">
                          {certification.issuer}
                        </span>
                      </span>
                    </span>

                    <ArrowUpRight
                      aria-hidden="true"
                      size={20}
                      strokeWidth={2.5}
                      strokeLinecap="square"
                      strokeLinejoin="miter"
                      className="shrink-0"
                    />
                  </a>
                </li>
              ))}
            </ul>

            <p className="border-t-[3px] border-black px-5 py-4 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] md:px-6">
              Each certificate opens in a new tab.
            </p>
          </div>
        </Reveal>

        <Reveal className="lg:col-span-5" delay={0.1}>
          <div className="flex h-full flex-col border-[3px] border-black">
            <div className="flex items-center justify-between gap-4 border-b-[3px] border-black bg-black px-5 py-4 text-white md:px-6">
              <h3 className="font-display text-xl uppercase leading-none md:text-2xl">
                Education
              </h3>
              <span className="font-mono text-[10px] tracking-[0.14em]">
                B.E. / 2026
              </span>
            </div>

            <div className="flex-1 p-5 md:p-6">
              <p className="section-kicker">{education.period}</p>
              <h3 className="mt-4 font-display text-3xl uppercase leading-[1.02] md:text-4xl">
                {education.institution}
              </h3>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em]">
                {education.location}
              </p>

              <div className="mt-8 border-t-[3px] border-black pt-5">
                <p className="section-kicker">Degree</p>
                <h4 className="mt-2 text-[22px] font-semibold leading-snug">
                  {education.degree}
                </h4>
                <p className="text-base leading-relaxed">{education.field}</p>
              </div>
            </div>

            <div className="flex items-end justify-between gap-4 border-t-[3px] border-black p-5 md:p-6">
              <div>
                <p className="section-kicker">CGPA</p>
                <p className="mt-1 font-display text-5xl leading-none md:text-6xl">
                  {education.cgpa}
                </p>
              </div>
              <span className="status-chip">Class of 2026</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
