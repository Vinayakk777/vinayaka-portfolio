"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { navItems, siteConfig } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;

    const update = () => {
      const marker = window.scrollY + 170;
      let current = "";

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= marker) current = item.id;
      }

      setActive(current);
    };

    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      menuRef.current
        ?.querySelector<HTMLAnchorElement>("a[href]")
        ?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = menuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );

      if (!focusable || focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopQuery = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (event: MediaQueryListEvent) => {
      if (event.matches) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    desktopQuery.addEventListener("change", onDesktop);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      desktopQuery.removeEventListener("change", onDesktop);
      document.body.style.overflow = "";
      previouslyFocused?.focus();
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b-[3px] border-black bg-paper">
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[1500px] items-center justify-between gap-4 border-x-[3px] border-black px-4 md:px-6">
        <a
          href="#top"
          className="flex shrink-0 items-center gap-3"
          aria-label={`${siteConfig.name} — back to top`}
        >
          <span className="flex h-9 w-9 items-center justify-center bg-black font-display text-[11px] tracking-tight text-white">
            UVP
          </span>
          <span className="hidden sm:block">
            <span className="block font-display text-[13px] uppercase leading-none">
              {siteConfig.name}
            </span>
            <span className="mt-1 block font-mono text-[9px] uppercase leading-none tracking-[0.16em]">
              AI/ML + Full Stack
            </span>
          </span>
        </a>

        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              aria-current={active === item.id ? "location" : undefined}
              className={cn(
                "px-2.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors duration-150 hover:bg-black hover:text-white",
                active === item.id && "bg-black text-white",
              )}
            >
              <span className="mr-1 text-[8px]">{item.index}</span>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn btn--primary btn--sm hidden sm:inline-flex"
          >
            Let&apos;s connect
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn btn--secondary btn--sm lg:hidden"
          >
            {open ? (
              <X aria-hidden="true" size={16} strokeWidth={2.5} />
            ) : (
              <Menu aria-hidden="true" size={16} strokeWidth={2.5} />
            )}
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-menu"
          ref={menuRef}
          className="on-dark fixed inset-x-0 bottom-0 top-[var(--header-h)] z-40 overflow-y-auto bg-black text-white lg:hidden"
        >
          <nav aria-label="Mobile" className="border-b-[3px] border-white">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "flex items-baseline justify-between border-b-[3px] border-white px-5 py-5 transition-colors duration-150 last:border-b-0 hover:bg-white hover:text-black",
                  active === item.id && "bg-white text-black",
                )}
              >
                <span className="font-display text-3xl uppercase leading-none">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em]">
                  {item.index}
                </span>
              </a>
            ))}
          </nav>

          <div className="grid gap-5 p-5">
            <p className="section-kicker">Get in touch</p>
            <a
              href={`mailto:${siteConfig.email}`}
              className="link link--light break-all font-mono text-sm"
            >
              {siteConfig.email}
            </a>

            <div className="flex flex-wrap gap-2">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--inverse btn--sm"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--inverse btn--sm"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>

            <p className="font-mono text-[10px] uppercase leading-relaxed tracking-[0.14em]">
              {siteConfig.location}
            </p>
          </div>
        </div>
      ) : null}
    </header>
  );
}
