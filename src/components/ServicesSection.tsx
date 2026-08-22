"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ClientConfig } from "@/data/clients";
import { ScrollTrigger, gsap } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import { ArrowIcon, Container, PhoneIcon, SectionLabel } from "./ui";

/**
 * Services as a proper card grid — image, title, description, CTA.
 *
 * `wide` services take a landscape card spanning two columns; `standard`
 * services take a portrait card spanning one. That rhythm (set on the data,
 * not here) is what keeps eight identical-looking cards from reading as a
 * flat grid — the eye gets a large moment every few cards instead of one
 * unbroken texture.
 */
export default function ServicesSection({
  client,
}: {
  client: ClientConfig;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const services = client.services;

  useReveal(rootRef, (kit) => {
    kit.lines("[data-services-heading]", { start: "top 85%" });
    kit.up("[data-services-intro] > *", {
      trigger: "[data-services-intro]",
      start: "top 90%",
      stagger: 0.1,
    });

    if (kit.reduced) return;

    // Cards rise in row-sized batches rather than one long stagger, so the
    // grid still feels composed once there are more than a handful of them.
    const cards = gsap.utils.toArray<HTMLElement>("[data-service-card]");
    gsap.set(cards, { autoAlpha: 0, y: 36 });
    ScrollTrigger.batch(cards, {
      start: "top 88%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.09,
          ease: "power2.out",
        }),
    });
  });

  return (
    <section
      id="services"
      ref={rootRef}
      className="relative overflow-hidden bg-ink py-20 text-bone sm:py-28 lg:py-36"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
      />

      <Container className="relative">
        {/* Header */}
        <div className="grid gap-y-8 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <SectionLabel index="02" tone="dark">
              Services
            </SectionLabel>
            <h2
              data-services-heading
              className="mt-7 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-bone"
            >
              {client.copy.services.heading}
            </h2>
          </div>

          <div data-services-intro className="lg:col-span-5">
            <p className="text-[15px] leading-relaxed text-ash-light sm:text-base">
              {client.copy.services.intro}
            </p>
            <a
              href={client.phoneHref}
              className="group mt-5 inline-flex items-center gap-2.5 rounded-full border border-bone/25 px-5 py-3 text-[12px] font-medium uppercase tracking-[0.12em] text-bone transition-colors duration-300 hover:border-clay hover:bg-clay"
            >
              <PhoneIcon className="text-clay-soft transition-colors duration-300 group-hover:text-bone" />
              {client.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Card grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:gap-7">
          {services.map((service, i) => {
            const wide = service.layout === "wide";
            return (
              <article
                key={service.id}
                data-service-card
                className={`group relative flex flex-col overflow-hidden rounded-2xl border border-bone/10 bg-ink-soft transition-colors duration-500 hover:border-clay/50 ${
                  wide ? "sm:col-span-2" : ""
                }`}
              >
                {/* Image */}
                <div
                  className={`relative w-full overflow-hidden ${
                    wide ? "aspect-16/9 sm:aspect-21/9" : "aspect-4/3"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt={service.alt}
                    fill
                    sizes={
                      wide
                        ? "(min-width: 1024px) 90vw, 100vw"
                        : "(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                    }
                    className="object-cover saturate-[0.82] transition-[transform,filter] duration-[1100ms] ease-out group-hover:scale-[1.06] group-hover:saturate-100"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink-soft via-ink-soft/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-70"
                  />
                  {/* Independent scrim behind the badge — the image can be
                      bright (sky, stone) where the bottom gradient gives no
                      cover at all, so the badge needs its own contrast. */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-ink/55 to-transparent"
                  />
                  <span className="absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink/80 font-label text-[11px] tabular-nums tracking-[0.1em] text-clay-soft shadow-[0_2px_10px_rgba(0,0,0,0.35)] ring-1 ring-bone/15 backdrop-blur-sm transition-colors duration-500 group-hover:text-bone">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.015em] text-bone sm:text-2xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ash-light sm:text-[15px]">
                    {service.summary}
                  </p>

                  <a
                    href="#contact"
                    aria-label={`Enquire about ${service.title}`}
                    className="group/cta mt-6 inline-flex items-center gap-2.5 self-start rounded-full border border-clay-soft/40 py-2.5 pl-4 pr-2.5 font-label text-[11px] font-medium uppercase tracking-[0.16em] text-clay-soft transition-colors duration-300 hover:border-clay hover:bg-clay hover:text-bone"
                  >
                    Enquire now
                    <span className="relative flex h-6 w-6 items-center justify-center rounded-full bg-clay-soft/15 transition-colors duration-300 group-hover/cta:bg-bone/20">
                      <ArrowIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover/cta:translate-x-0.5" />
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
