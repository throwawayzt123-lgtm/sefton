"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ClientConfig } from "@/data/clients";
import { gsap } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import { ArrowIcon, Container, PhoneIcon, SectionLabel } from "./ui";

/** Corner brackets, echoing the frame around the hero video. */
const brackets = [
  { key: "tl", className: "left-0 top-0 border-l border-t", from: { x: 14, y: 14 } },
  { key: "tr", className: "right-0 top-0 border-r border-t", from: { x: -14, y: 14 } },
  { key: "bl", className: "bottom-0 left-0 border-b border-l", from: { x: 14, y: -14 } },
  { key: "br", className: "bottom-0 right-0 border-b border-r", from: { x: -14, y: -14 } },
];

export default function CtaSection({ client }: { client: ClientConfig }) {
  const rootRef = useRef<HTMLElement>(null);

  useReveal(rootRef, (kit) => {
    kit.lines("[data-cta-heading]", { start: "top 80%" });
    kit.up("[data-cta-eyebrow]", { start: "top 88%", y: 18 });
    kit.up("[data-cta-body]", { start: "top 88%", y: 22 });
    kit.up("[data-cta-phone]", { start: "top 88%", y: 26, duration: 1 });
    kit.up("[data-cta-actions]", { start: "top 90%", y: 22 });
    kit.up("[data-cta-detail]", {
      trigger: "[data-cta-details]",
      start: "top 92%",
      y: 20,
      stagger: 0.1,
    });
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
      className="bg-bone pb-20 pt-4 sm:pb-28 lg:pb-36"
      aria-labelledby="cta-heading"
    >
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-ink px-6 py-16 sm:px-10 sm:py-20 lg:px-16 lg:py-24">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Image
              data-cta-media
              src="https://images.unsplash.com/photo-1518736346281-76873166a64a?auto=format&fit=crop&w=1800&q=70"
              alt=""
              fill
              sizes="100vw"
              className="scale-110 object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/90 to-ink/60" />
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

          <div className="relative grid gap-y-10 lg:grid-cols-12 lg:items-center lg:gap-x-14">
            <div className="lg:col-span-7">
              <div data-cta-eyebrow>
                <SectionLabel index="05" tone="dark">
                  {client.copy.cta.eyebrow}
                </SectionLabel>
              </div>

              <h2
                id="cta-heading"
                data-cta-heading
                className="mt-7 font-display text-[clamp(2rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-bone"
              >
                {client.copy.cta.heading}
              </h2>

              <p
                data-cta-body
                className="mt-6 max-w-xl text-[15px] leading-relaxed text-ash-light sm:text-base"
              >
                {client.copy.cta.body}
              </p>
            </div>

            {/* The conversion block */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-bone/12 bg-bone/[0.04] p-6 backdrop-blur-sm sm:p-8">
                <p className="font-label text-[10px] uppercase tracking-[0.24em] text-ash-light">
                  Call us directly
                </p>
                <a
                  data-cta-phone
                  href={client.phoneHref}
                  className="mt-3 flex items-center gap-3 font-display text-[clamp(1.6rem,3vw,2.35rem)] font-semibold leading-none tracking-[-0.02em] text-bone transition-colors duration-300 hover:text-clay-soft"
                >
                  <PhoneIcon className="h-5 w-5 shrink-0 text-clay-soft" />
                  <span className="break-words">{client.phoneDisplay}</span>
                </a>

                <div
                  data-cta-actions
                  className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row"
                >
                  <a
                    href={client.phoneHref}
                    className="inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-clay px-6 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
                  >
                    <PhoneIcon />
                    Call now
                  </a>
                  <a
                    href={client.phoneHref}
                    aria-label="Call to request a quote"
                    className="group inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-bone/30 px-6 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-bone transition-colors duration-300 hover:border-bone hover:bg-bone/10"
                  >
                    Get a Quote
                    <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div
            data-cta-details
            className="relative mt-12 grid gap-8 border-t border-rule-dark pt-8 sm:grid-cols-3 lg:mt-16"
          >
            <div data-cta-detail>
              <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
                Where we work
              </p>
              <p className="mt-2 text-[15px] text-bone">{client.serviceArea}</p>
            </div>
            <div data-cta-detail className="sm:col-span-2">
              <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
                Find us
              </p>
              <a
                href={client.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-2 inline-flex items-center gap-2 text-[15px] text-bone transition-colors duration-300 hover:text-clay-soft"
              >
                {client.addressLine}
                <ArrowIcon className="h-3.5 w-3.5 shrink-0 -rotate-45 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
