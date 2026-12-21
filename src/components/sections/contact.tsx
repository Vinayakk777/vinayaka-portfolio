import { ArrowUpRight } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { StatusChip } from "@/components/ui/chip";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/data/site";

const iconProps = {
  "aria-hidden": true,
  size: 14,
  strokeWidth: 2.5,
  strokeLinecap: "square",
  strokeLinejoin: "miter",
} as const;

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <SectionHeading
        index="06"
        eyebrow="Contact"
        title="Let's build something useful."
        description="Have a role, a project, or an idea worth discussing? Send a note — I read every message."
        titleId="contact-title"
      />

      <div className="grid lg:grid-cols-12">
        <div className="border-b-[3px] border-black p-5 md:p-8 lg:col-span-5 lg:border-b-0 lg:border-r-[3px] lg:p-10">
          <StatusChip tone="success">Open to connect</StatusChip>

          <h3 className="mt-6 font-display text-4xl uppercase leading-[0.95] md:text-5xl lg:text-4xl xl:text-5xl">
            Tell me what you&apos;re building.
          </h3>

          <p className="mt-5 max-w-md text-base leading-relaxed md:text-lg">
            I&apos;m always happy to talk about AI products, full-stack
            engineering, or a problem worth solving. Email works best — or use
            the form.
          </p>

          <div className="mt-8">
            <p className="section-kicker">Email</p>
            <div className="mt-2 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${siteConfig.email}`}
                className="link break-all font-mono text-base md:text-lg"
              >
                {siteConfig.email}
              </a>
              <CopyEmailButton />
            </div>
          </div>

          <dl className="mt-8 divide-y-[3px] divide-black border-y-[3px] border-black">
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="section-kicker">GitHub</dt>
              <dd>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-1 font-mono text-xs"
                >
                  Vinayakk777 <ArrowUpRight {...iconProps} />
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="section-kicker">LinkedIn</dt>
              <dd>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link inline-flex items-center gap-1 font-mono text-xs"
                >
                  vinayakaprabhu21 <ArrowUpRight {...iconProps} />
                </a>
              </dd>
            </div>
            <div className="flex items-center justify-between gap-4 py-3">
              <dt className="section-kicker">Location</dt>
              <dd className="text-right font-mono text-xs">
                {siteConfig.location}
              </dd>
            </div>
          </dl>

          <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em]">
            Based in India · IST (UTC+5:30)
          </p>
        </div>

        <div className="p-5 md:p-8 lg:col-span-7 lg:p-10">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
