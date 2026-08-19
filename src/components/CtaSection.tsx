"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/data/site";
import { gsap } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import { ArrowIcon, Container, PhoneIcon } from "./ui";

/** Corner brackets, echoing the frame around the hero video. */
const brackets = [
  { key: "tl", className: "left-0 top-0 border-l border-t", from: { x: 14, y: 14 } },
  { key: "tr", className: "right-0 top-0 border-r border-t", from: { x: -14, y: 14 } },
  { key: "bl", className: "bottom-0 left-0 border-b border-l", from: { x: 14, y: -14 } },
  { key: "br", className: "bottom-0 right-0 border-b border-r", from: { x: -14, y: -14 } },
];

export default function CtaSection() {
  const rootRef = useRef<HTMLElement>(null);

  useReveal(rootRef, (kit) => {
    kit.lines("[data-cta-heading]", { start: "top 78%" });
    kit.up("[data-cta-copy] > *", {
      trigger: "[data-cta-copy]",
      start: "top 88%",
      stagger: 0.11,
    });
    kit.up("[data-cta-detail]", { start: "top 92%", y: 22 });
    kit.parallax("[data-cta-media]", { amount: 14, trigger: rootRef.current });

    if (kit.reduced) return;

    brackets.forEach((bracket, i) => {
      gsap.fromTo(
        `[data-cta-bracket="${bracket.key}"]`,
        { autoAlpha: 0, ...bracket.from },
        {
          autoAlpha: 1,
          x: 0,
          y: 0,
          duration: 0.9,
          delay: i * 0.08,
          ease: "power3.out",
          scrollTrigger: { trigger: rootRef.current, start: "top 72%" },
        },
      );
    });
  });

  return (
    <section
      id="contact"
      ref={rootRef}
      className="bg-bone pb-24 pt-4 sm:pb-32 lg:pb-40"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-20 sm:px-10 sm:py-24 lg:px-16 lg:py-32">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Image
              data-cta-media
              src="https://images.unsplash.com/photo-1518736346281-76873166a64a?auto=format&fit=crop&w=1800&q=70"
              alt=""
              fill
              sizes="100vw"
              className="scale-110 object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/85 to-ink/55" />
            <div className="grain absolute inset-0 opacity-[0.06] mix-blend-overlay" />
          </div>

          {/* Drawn-in corner frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-6"
          >
            {brackets.map((bracket) => (
              <span
                key={bracket.key}
                data-cta-bracket={bracket.key}
                className={`absolute h-5 w-5 border-bone/30 ${bracket.className}`}
              />
            ))}
          </div>

          <div className="relative max-w-3xl">
            <div data-cta-copy>
              <p className="font-label text-[10px] uppercase tracking-[0.24em] text-clay-soft sm:text-[11px]">
                Get in touch
              </p>
            </div>

            <h2
              id="cta-heading"
              data-cta-heading
              className="mt-6 font-display text-[clamp(2.1rem,4.8vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-bone"
            >
              Need roofing or building work in Macclesfield?
            </h2>

            <div data-cta-detail>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-ash-light sm:text-lg">
                Speak with Sefton Roofing &amp; General Building about your
                property and the work you need.
              </p>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
                <a
                  href={site.phoneHref}
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-bone px-7 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-clay hover:text-bone"
                >
                  <PhoneIcon />
                  Call {site.phoneDisplay}
                </a>
                <a
                  href={site.phoneHref}
                  aria-label="Call to request a quote"
                  className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-bone/30 px-7 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-bone transition-colors duration-300 hover:border-bone hover:bg-bone/10"
                >
                  Get a Quote
                  <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </div>

              <div className="mt-12 grid gap-6 border-t border-rule-dark pt-8 sm:grid-cols-2">
                <div>
                  <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
                    Where we work
                  </p>
                  <p className="mt-2 text-bone">{site.serviceArea}</p>
                </div>
                <div>
                  <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
                    Find us
                  </p>
                  <a
                    href={site.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-bone underline decoration-bone/30 underline-offset-4 transition-colors duration-300 hover:text-clay-soft hover:decoration-clay-soft"
                  >
                    {site.addressLine}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
