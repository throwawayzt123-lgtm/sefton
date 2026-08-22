"use client";

import { useRef } from "react";
import type { ClientConfig } from "@/data/clients";
import { navLinks } from "@/data/clients/types";
import { useReveal } from "@/lib/reveal";
import { Container } from "./ui";

function ArrowUp({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 ${className}`}
    >
      <path
        d="M10 16V5M5 9.5 10 4.5l5 5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function SiteFooter({ client }: { client: ClientConfig }) {
  const rootRef = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useReveal(rootRef, (kit) => {
    kit.up("[data-footer-col]", {
      trigger: "[data-footer-grid]",
      start: "top 88%",
      y: 22,
      stagger: 0.09,
    });
    kit.up("[data-footer-bar]", { start: "top 96%", y: 14 });
    kit.lines("[data-footer-wordmark]", { start: "top 96%", duration: 1.2 });
  });

  return (
    <footer ref={rootRef} className="relative overflow-hidden bg-ink text-bone">
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
      />

      <Container className="relative">
        <div
          data-footer-grid
          className="grid gap-12 border-b border-rule-dark py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-20"
        >
          <div data-footer-col className="lg:col-span-5">
            <p className="font-display text-2xl font-semibold leading-tight tracking-[-0.018em] sm:text-3xl">
              {client.shortName}
              <span className="block italic text-clay-soft">
                {client.tagline}
              </span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ash-light">
              {client.copy.footer.blurb}
            </p>
          </div>

          <nav
            data-footer-col
            aria-label="Footer"
            className="lg:col-span-3 lg:col-start-7"
          >
            <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
              Navigate
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2.5 text-sm text-bone/85 transition-colors duration-300 hover:text-clay-soft"
                  >
                    <span
                      aria-hidden="true"
                      className="h-px w-0 bg-clay-soft transition-all duration-300 group-hover:w-5"
                    />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div data-footer-col className="lg:col-span-4">
            <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
              Contact
            </p>
            <a
              href={client.phoneHref}
              className="mt-5 block font-display text-2xl font-medium tracking-[-0.018em] text-bone transition-colors duration-300 hover:text-clay-soft"
            >
              {client.phoneDisplay}
            </a>
            <address className="mt-5 text-sm not-italic leading-relaxed text-ash-light">
              <a
                href={client.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors duration-300 hover:text-bone"
              >
                {client.address.street}
                <br />
                {client.address.city} {client.address.postcode}
                <br />
                {client.address.country}
              </a>
            </address>
            <p className="mt-5 text-sm text-ash-light">
              <span className="text-bone/60">Service area — </span>
              {client.serviceArea}
            </p>
          </div>
        </div>

        <div
          data-footer-bar
          className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="font-label text-[10px] uppercase tracking-[0.2em] text-ash-light">
            &copy; {year} {client.name}
          </p>
          <a
            href="#home"
            className="group inline-flex items-center gap-2.5 font-label text-[10px] uppercase tracking-[0.2em] text-ash-light transition-colors duration-300 hover:text-bone"
          >
            Back to top
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-rule-dark transition-colors duration-300 group-hover:border-clay group-hover:text-clay-soft">
              <ArrowUp className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </span>
          </a>
        </div>
      </Container>

      {/* Oversized wordmark, cropped by the footer's own edge */}
      <div aria-hidden="true" className="relative select-none">
        <Container>
          <p
            data-footer-wordmark
            className="translate-y-[16%] whitespace-nowrap font-display text-[16.5vw] font-semibold leading-[0.78] tracking-[-0.03em] text-bone/6"
          >
            {client.shortName}
          </p>
        </Container>
      </div>
    </footer>
  );
}
