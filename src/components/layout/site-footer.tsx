import { ArrowUp } from "lucide-react";

import { navItems, siteConfig } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="on-dark border-t-[5px] border-black bg-black text-white">
      <div className="mx-auto w-full max-w-[1500px] border-x-[3px] border-white px-5 py-12 md:px-8 md:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3"
              aria-label={`${siteConfig.name} — back to top`}
            >
              <span className="flex h-12 w-12 items-center justify-center bg-white font-display text-sm text-black">
                UVP
              </span>
              <span className="font-display text-lg uppercase leading-none sm:text-xl">
                {siteConfig.name}
              </span>
            </a>
            <p className="mt-5 max-w-sm font-mono text-xs leading-relaxed">
              AI/ML developer and full-stack engineer building practical AI
              products from Bengaluru, India.
            </p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="link link--light mt-5 inline-block break-all font-mono text-sm"
            >
              {siteConfig.email}
            </a>
          </div>

          <div className="lg:col-span-3">
            <p className="section-kicker">Index</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="font-mono text-[11px] uppercase tracking-[0.12em] underline-offset-4 hover:underline"
                  >
                    <span className="mr-1 text-[9px]">{item.index}</span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <p className="section-kicker">Elsewhere</p>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link link--light font-mono text-xs"
                >
                  GitHub <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link link--light font-mono text-xs"
                >
                  LinkedIn <span aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="link link--light font-mono text-xs"
                >
                  Start a conversation <span aria-hidden="true">→</span>
                </a>
              </li>
            </ul>
            <p className="mt-6 font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em]">
              {siteConfig.location}
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t-[3px] border-white pt-6 font-mono text-[10px] uppercase tracking-[0.14em] sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name}. All rights reserved.</p>
          <p>Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
          <a
            href="#top"
            className="inline-flex items-center gap-2 underline-offset-4 hover:underline"
          >
            Back to top
            <ArrowUp
              aria-hidden="true"
              size={14}
              strokeWidth={2.5}
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </a>
        </div>
      </div>
    </footer>
  );
}
