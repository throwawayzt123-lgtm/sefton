"use client";

import { useEffect, useRef, useState } from "react";
import type { ClientConfig } from "@/data/clients";
import { navLinks } from "@/data/clients/types";
import { gsap, ScrollTrigger, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { ArrowIcon, Container, PhoneIcon } from "./ui";

function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={`h-7 w-7 shrink-0 ${className}`}
    >
      <path
        d="M2 17.5 16 5l14 12.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.5 21.5 16 13l9.5 8.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.55"
      />
      <path
        d="M11 26 16 21.5 21 26"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.3"
      />
    </svg>
  );
}

export default function SiteHeader({ client }: { client: ClientConfig }) {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const menuTl = useRef<gsap.core.Timeline | null>(null);

  /* Swap the header to its solid state once the hero has scrolled away. */
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const hero = document.getElementById("home");
      if (!hero) return;
      ScrollTrigger.create({
        trigger: hero,
        start: "bottom top+=80",
        end: "max",
        onToggle: (self) => setSolid(self.isActive),
      });
    }, headerRef);
    return () => ctx.revert();
  }, []);

  /* Mobile panel open/close animation, built once and replayed. */
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      if (!panel) return;
      const items = panel.querySelectorAll<HTMLElement>("[data-menu-item]");

      menuTl.current = gsap
        .timeline({ paused: true })
        .fromTo(
          panel,
          { autoAlpha: 0, y: -12 },
          { autoAlpha: 1, y: 0, duration: 0.35, ease: "power2.out" },
        )
        .fromTo(
          items,
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.055,
            ease: "power2.out",
          },
          "-=0.18",
        );
    }, headerRef);
    return () => {
      menuTl.current = null;
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const tl = menuTl.current;
    if (!tl) return;
    if (open) tl.play();
    else tl.reverse();
  }, [open]);

  /* Escape closes the menu; the page behind it stays put while it is open. */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = previous;
    };
  }, [open]);

  const onLight = solid || open;

  return (
    <header
      ref={headerRef}
      className="fixed inset-x-0 top-0 z-50"
      data-solid={solid ? "true" : "false"}
    >
      {/* Legibility wash over the video, only while the header is transparent */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-ink/45 to-transparent transition-opacity duration-500 ${
          onLight ? "opacity-0" : "opacity-100"
        }`}
      />
      <div
        className={`relative transition-colors duration-500 ${
          onLight
            ? "border-b border-rule bg-bone/90 backdrop-blur-md"
            : "border-b border-transparent bg-transparent"
        }`}
      >
        <Container>
          <div className="flex h-16 items-center justify-between sm:h-20">
            <a
              href="#home"
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 transition-colors duration-500 ${
                onLight ? "text-ink" : "text-bone"
              }`}
            >
              <BrandMark className={onLight ? "text-clay" : "text-bone"} />
              <span className="flex flex-col leading-none">
                <span className="font-display text-lg font-semibold tracking-[-0.018em] sm:text-xl">
                  {client.shortName}
                </span>
                <span
                  className={`mt-1 font-label text-[9px] uppercase tracking-[0.24em] ${
                    onLight ? "text-ash" : "text-bone/70"
                  }`}
                >
                  {client.tagline}
                </span>
              </span>
            </a>

            <nav aria-label="Primary" className="hidden lg:block">
              <ul className="flex items-center gap-9">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className={`group relative text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                        onLight
                          ? "text-ink/70 hover:text-ink"
                          : "text-bone/80 hover:text-bone"
                      }`}
                    >
                      {link.label}
                      <span
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-0 h-px w-full origin-left scale-x-0 bg-clay transition-transform duration-300 group-hover:scale-x-100"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={client.phoneHref}
                className={`hidden items-center gap-2 rounded-full border px-5 py-2.5 text-[13px] font-medium tracking-[0.06em] transition-colors duration-300 lg:inline-flex ${
                  onLight
                    ? "border-ink/20 text-ink hover:border-clay hover:text-clay"
                    : "border-bone/35 text-bone hover:border-bone hover:bg-bone hover:text-ink"
                }`}
              >
                <PhoneIcon />
                {client.phoneDisplay}
              </a>

              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                className={`inline-flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-300 lg:hidden ${
                  onLight ? "border-ink/20 text-ink" : "border-bone/35 text-bone"
                }`}
              >
                <span className="sr-only">
                  {open ? "Close menu" : "Open menu"}
                </span>
                <span aria-hidden="true" className="relative block h-3 w-5">
                  <span
                    className={`absolute left-0 block h-px w-5 bg-current transition-all duration-300 ${
                      open ? "top-1.5 rotate-45" : "top-0"
                    }`}
                  />
                  <span
                    className={`absolute left-0 block h-px w-5 bg-current transition-all duration-300 ${
                      open ? "top-1.5 -rotate-45" : "top-3"
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>
        </Container>
      </div>

      {/* Mobile navigation */}
      <div
        id="mobile-menu"
        ref={panelRef}
        className={`invisible border-b border-rule bg-bone opacity-0 lg:hidden ${
          open ? "" : "pointer-events-none"
        }`}
      >
        <Container>
          <nav aria-label="Mobile" className="py-6">
            <ul className="flex flex-col">
              {navLinks.map((link, i) => (
                <li key={link.href} data-menu-item>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center justify-between border-b border-rule py-4 text-ink"
                  >
                    <span className="font-display text-2xl font-medium tracking-[-0.018em]">{link.label}</span>
                    <span className="font-label text-[10px] tracking-[0.2em] text-ash">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <div data-menu-item className="mt-7 flex flex-col gap-3">
              <a
                href={client.phoneHref}
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-6 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-bone"
              >
                <PhoneIcon />
                {client.phoneDisplay}
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/25 px-6 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-ink"
              >
                Get a Quote
                <ArrowIcon />
              </a>
              <p className="pt-2 text-center font-label text-[10px] uppercase tracking-[0.2em] text-ash">
                {client.serviceArea}
              </p>
            </div>
          </nav>
        </Container>
      </div>
    </header>
  );
}
