"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const NAV = [
  { label: "About", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "AI Innovation Lab", href: "#lab" },
  { label: "Learning Hub", href: "#learning" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const sections = NAV.map((n) => document.querySelector(n.href)).filter(
      Boolean
    ) as Element[];
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive("#" + e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => obs.observe(s));

    return () => {
      window.removeEventListener("scroll", onScroll);
      obs.disconnect();
    };
  }, []);

  // Links are light over the dark hero; dark once the white bar appears.
  const onLight = scrolled || open;
  const linkBase = onLight ? "text-ink/75" : "text-white/85";
  const brand = onLight ? "text-ink" : "text-white";

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        onLight
          ? "bg-white/95 shadow-[0_6px_30px_rgba(0,0,0,0.07)] backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="container-x flex h-[78px] items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <Image
            src="/images/logo.png"
            alt="LOOP logo"
            width={48}
            height={48}
            className="h-12 w-12 object-contain"
          />
          <span
            className={`text-2xl font-extrabold tracking-tight transition-colors ${brand}`}
          >
            LOOP
          </span>
        </a>

        <ul className="hidden items-center gap-9 xl:flex">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`relative text-[15px] font-semibold transition-colors hover:text-accent ${
                  active === item.href ? "text-accent" : linkBase
                }`}
              >
                {item.label}
                <span
                  className={`absolute -bottom-1.5 left-0 h-0.5 rounded-full bg-accent transition-all duration-300 ${
                    active === item.href ? "w-full" : "w-0"
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden xl:block">
          <a href="#contact" className="btn-primary py-3 text-[15px]">
            Get Started
          </a>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
          className={`flex h-11 w-11 items-center justify-center rounded-lg transition-colors xl:hidden ${brand}`}
        >
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </>
            ) : (
              <>
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-black/5 bg-white transition-[max-height] duration-300 xl:hidden ${
          open ? "max-h-[420px]" : "max-h-0"
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-4">
          {NAV.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block rounded-xl px-4 py-3.5 text-base font-semibold text-ink/80 hover:bg-accent-light hover:text-accent"
              >
                {item.label}
              </a>
            </li>
          ))}
          <li className="px-1 pt-2">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="btn-primary w-full"
            >
              Get Started
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
