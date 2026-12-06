"use client";

import { useEffect, useState, type MouseEvent } from "react";

const links = [
  { label: "Home", href: "#top" },
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("#top");
  const activeLabel =
    links.find((link) => link.href === activeSection)?.label ?? "Home";

  const navigateTo = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector<HTMLElement>(href);
    if (!target) return;

    event.preventDefault();
    window.history.pushState(null, "", href);
    target.scrollIntoView({ behavior: "instant", block: "start" });
    setActiveSection(href);
    setIsOpen(false);
  };

  useEffect(() => {
    let frame = 0;

    const updateActiveSection = () => {
      frame = 0;
      const activationLine = window.innerHeight * 0.35;
      let nextSection = "#top";

      const isAtPageEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;

      if (isAtPageEnd) {
        nextSection = "#contact";
      } else {
        for (const link of links) {
          const section = document.getElementById(link.href.slice(1));
          if (section && section.getBoundingClientRect().top <= activationLine) {
            nextSection = link.href;
          }
        }
      }

      setActiveSection((current) =>
        current === nextSection ? current : nextSection,
      );
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-[60] px-4 pt-4 sm:px-8 sm:pt-6">
      <nav
        aria-label="Main navigation"
        className="relative mx-auto flex max-w-[1400px] items-center justify-between rounded-full border border-white/10 bg-[#090b0f]/65 px-5 py-3.5 shadow-lg shadow-black/10 backdrop-blur-xl sm:px-7"
      >
        <a
          href="#top"
          aria-label="Harsh Gupta home"
          onClick={(event) => navigateTo(event, "#top")}
          className="font-semibold tracking-[-0.06em] text-white"
        >
          HG<span className="text-[#c5f467]">.</span>
        </a>

        <div className="hidden items-center gap-2 md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(event) => navigateTo(event, link.href)}
              aria-current={activeSection === link.href ? "location" : undefined}
              className={`rounded-full border px-3 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300 ${
                activeSection === link.href
                  ? "border-[#c5f467]/35 bg-[#c5f467]/10 text-[#c5f467] shadow-[0_0_20px_rgba(197,244,103,0.18)]"
                  : "border-transparent text-white/60 hover:text-[#c5f467]"
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="mailto:harsh1717gupta@gmail.com"
          className="hidden rounded-full border border-white/20 px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-white/80 transition-colors hover:border-[#c5f467] hover:text-[#c5f467] sm:block"
        >
          Get in touch <span aria-hidden="true">↗</span>
        </a>

        <button
          type="button"
          aria-expanded={isOpen}
          aria-label={
            isOpen
              ? "Close navigation menu"
              : `Open navigation menu, current section: ${activeLabel}`
          }
          aria-controls="mobile-navigation"
          onClick={() => setIsOpen((open) => !open)}
          className={`flex items-center gap-2 rounded-full border px-4 py-2 text-[0.65rem] font-semibold uppercase tracking-[0.12em] transition-all duration-300 md:hidden ${
            isOpen
              ? "border-white/20 text-white/80"
              : "border-[#c5f467]/35 bg-[#c5f467]/10 text-[#c5f467] shadow-[0_0_16px_rgba(197,244,103,0.16)]"
          }`}
        >
          <span>{isOpen ? "Close" : activeLabel}</span>
          <span aria-hidden="true" className="text-sm leading-none">
            {isOpen ? "×" : "☰"}
          </span>
        </button>

        {isOpen && (
          <div
            id="mobile-navigation"
            className="absolute inset-x-0 top-[calc(100%+0.5rem)] rounded-3xl border border-white/10 bg-[#101216]/95 p-3 shadow-2xl backdrop-blur-xl md:hidden"
          >
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(event) => navigateTo(event, link.href)}
                aria-current={activeSection === link.href ? "location" : undefined}
                className={`block rounded-2xl px-4 py-3 text-sm transition-colors ${
                  activeSection === link.href
                    ? "bg-[#c5f467]/10 text-[#c5f467] shadow-[inset_0_0_0_1px_rgba(197,244,103,0.2)]"
                    : "text-white/75 hover:bg-white/5 hover:text-[#c5f467]"
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
