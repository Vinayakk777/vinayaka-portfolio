import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { aboutFocus } from "@/data/site";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="border-b-[3px] border-black"
    >
      <SectionHeading
        index="01"
        eyebrow="About"
        title="Applied AI. Shipped software."
        description="The short version: I turn models into products people can actually use."
        titleId="about-title"
      />

      <div className="grid lg:grid-cols-12">
        <Reveal className="p-5 md:p-8 lg:col-span-7 lg:border-r-[3px] lg:border-black lg:p-10">
          <p className="max-w-3xl text-2xl font-medium leading-[1.35] md:text-3xl">
            I&apos;m an AI/ML developer and full-stack engineer based in Bengaluru,
            building systems that connect models to real interfaces.
          </p>

          <div className="mt-8 max-w-2xl space-y-5 text-base leading-relaxed md:text-[17px]">
            <p>
              My work sits at the intersection of applied machine learning and
              product engineering. I&apos;ve built multimodal AI applications with
              LLM integrations, retrieval-augmented generation workflows,
              real-time streaming, and safety checks — along with the full-stack
              layers that make them usable.
            </p>
            <p>
              At SuprMentr, I worked across a real-time chat application and a
              Fitness Tracker, contributing to frontend–backend integration,
              authentication, database operations, and REST APIs. That
              experience shaped how I approach AI: as part of a product, not a
              standalone demo.
            </p>
            <p>
              I completed my B.E. in Computer Science and Design at K S
              Institute of Technology. My interests span artificial
              intelligence, generative AI, machine learning, and full-stack
              development — with a bias toward building practical software.
            </p>
          </div>
        </Reveal>

        <div className="border-t-[3px] border-black lg:col-span-5 lg:border-t-0">
          <div className="border-b-[3px] border-black bg-black px-5 py-3 text-white md:px-8">
            <p className="section-kicker">Focus areas</p>
          </div>

          <ul className="divide-y-[3px] divide-black">
            {aboutFocus.map((item, index) => (
              <li key={item}>
                <Reveal delay={index * 0.05}>
                  <div className="hover-row flex items-baseline justify-between gap-4 px-5 py-4 md:px-8">
                    <span className="font-display text-xl uppercase leading-none md:text-2xl">
                      {item}
                    </span>
                    <span className="font-mono text-[10px]">
                      0{index + 1}
                    </span>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal
            className="border-t-[3px] border-black p-5 md:p-8"
            delay={0.1}
          >
            <p className="section-kicker">Approach</p>
            <p className="mt-3 text-lg leading-relaxed">
              Start with the problem. Bring the model in where it earns its
              place, then build the interface, data, and safety around it.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
