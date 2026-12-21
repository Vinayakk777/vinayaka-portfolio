import { ActionLink } from "@/components/ui/action-link";
import { StatusChip } from "@/components/ui/chip";
import { heroStats, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

const profileRows = [
  { label: "Role", value: "AI/ML + Full Stack Developer" },
  { label: "Base", value: "Bengaluru, Karnataka, India" },
  { label: "Focus", value: "Generative AI, RAG, Machine Learning" },
  { label: "Stack", value: "Python, TypeScript, React, Next.js" },
];

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="border-b-[5px] border-black"
    >
      <div className="grid lg:grid-cols-12">
        <div className="border-b-[3px] border-black p-5 md:p-8 lg:col-span-8 lg:border-b-0 lg:border-r-[3px] lg:p-12">
          <div
            className="hero-fade flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em]"
            style={{ animationDelay: "60ms" }}
          >
            <span>Portfolio / 2026</span>
            <span>AI/ML + Full Stack</span>
            <span>Bengaluru, IN</span>
          </div>

          <div className="mt-12 md:mt-16">
            <p
              className="hero-fade font-mono text-[11px] uppercase tracking-[0.2em] md:text-xs"
              style={{ animationDelay: "140ms" }}
            >
              Hello — I&apos;m
            </p>
            <h1 id="hero-title" className="hero-name mt-3">
              <span className="hero-line-wrap">
                <span
                  className="hero-line"
                  style={{ animationDelay: "120ms" }}
                >
                  U Vinayaka
                </span>
              </span>
              <span className="hero-line-wrap mt-1">
                <span
                  className="hero-line"
                  style={{ animationDelay: "240ms" }}
                >
                  <span className="inline-block bg-black px-2 text-white md:px-4">
                    Prabhu
                  </span>
                </span>
              </span>
            </h1>
          </div>

          <p
            className="hero-fade mt-8 max-w-xl text-lg leading-relaxed md:text-xl"
            style={{ animationDelay: "380ms" }}
          >
            I build <strong className="font-semibold">multimodal AI applications</strong>{" "}
            and <strong className="font-semibold">full-stack products</strong> — from
            LLM workflows and RAG pipelines to the interfaces people actually use.
          </p>

          <div
            className="hero-fade mt-9 flex flex-wrap gap-3"
            style={{ animationDelay: "480ms" }}
          >
            <ActionLink href="#projects" variant="primary" size="lg">
              View my projects
            </ActionLink>
            <ActionLink href="#contact" variant="secondary" size="lg">
              Let&apos;s connect
            </ActionLink>
          </div>

          <div
            className="hero-fade mt-10 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[10px] uppercase tracking-[0.16em]"
            style={{ animationDelay: "560ms" }}
          >
            <span>Python / TypeScript</span>
            <span aria-hidden="true">/</span>
            <span>LLMs / RAG</span>
            <span aria-hidden="true">/</span>
            <span>React / Next.js</span>
          </div>
        </div>

        <aside className="flex flex-col lg:col-span-4" aria-label="Profile summary">
          <div className="flex items-center justify-between gap-3 border-b-[3px] border-black bg-black px-5 py-4 text-white">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]">
              Profile / 001
            </span>
            <StatusChip tone="success">Open to connect</StatusChip>
          </div>

          <dl className="flex-1 divide-y-[3px] divide-black">
            {profileRows.map((row, index) => (
              <div
                key={row.label}
                className="grid grid-cols-[78px_1fr] gap-3 px-5 py-4"
              >
                <dt className="font-mono text-[9px] uppercase leading-relaxed tracking-[0.14em]">
                  0{index + 1} / {row.label}
                </dt>
                <dd className="font-mono text-xs leading-relaxed">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="border-t-[3px] border-black p-5">
            <p className="section-kicker">Currently</p>
            <p className="mt-3 font-display text-2xl uppercase leading-[1.05]">
              Building AI systems that ship.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="link mt-4 inline-block break-all font-mono text-xs"
            >
              {siteConfig.email}
            </a>
          </div>
        </aside>
      </div>

      <div className="grid border-t-[3px] border-black sm:grid-cols-3">
        {heroStats.map((stat, index) => (
          <div
            key={stat.index}
            className={cn(
              "flex items-baseline gap-4 px-5 py-4 md:px-8",
              index < heroStats.length - 1 &&
                "border-b-[3px] border-black sm:border-b-0 sm:border-r-[3px]",
            )}
          >
            <span className="font-mono text-[10px]">{stat.index}</span>
            <span className="font-display text-base uppercase leading-none md:text-lg">
              {stat.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
