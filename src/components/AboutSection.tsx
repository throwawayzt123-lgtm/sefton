"use client";

import Image from "next/image";
import { useRef } from "react";
import { site } from "@/data/site";
import { useReveal } from "@/lib/reveal";
import { ArrowIcon, Container, PhoneIcon, SectionLabel } from "./ui";

/** Three plain-English groupings of the work, drawn from the service list. */
const capabilities = [
  {
    id: "roofs",
    title: "Roofs",
    body: "New installations, repairs, re-pointing and ongoing maintenance.",
  },
  {
    id: "roofline",
    title: "Roofline",
    body: "UPVC fascias, soffits, bargeboards, gutters and downpipes.",
  },
  {
    id: "exteriors",
    title: "Exteriors",
    body: "Cladding, brick and stone effects, insulation and painting.",
  },
];

const facts = [
  { label: "Based in", value: "Macclesfield, Cheshire" },
  { label: "Coverage", value: site.serviceArea },
  { label: "Direct line", value: site.phoneDisplay },
];

export default function AboutSection() {
  const rootRef = useRef<HTMLElement>(null);

  useReveal(rootRef, (kit) => {
    kit.lines("[data-about-heading]", { start: "top 82%" });
    kit.lines("[data-about-lead]", { start: "top 85%", stagger: 0.07 });
    kit.draw("[data-about-rule]");
    kit.draw("[data-cap-rule]", { start: "top 92%", duration: 0.9 });
    kit.up("[data-cap-row]", {
      trigger: "[data-cap-list]",
      start: "top 82%",
      y: 22,
      stagger: 0.12,
    });
    kit.up("[data-reveal]");
    kit.parallax("[data-about-media]", { amount: 16 });
    kit.up("[data-about-card]", { start: "top 92%", y: 34 });
  });

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative bg-bone py-24 sm:py-32 lg:py-40"
    >
      <Container>
        <div className="grid gap-y-16 lg:grid-cols-12 lg:gap-x-12">
          {/* Left rail holds position while the copy moves past it */}
          <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <SectionLabel index="01">About</SectionLabel>

            <h2
              data-about-heading
              className="mt-8 font-display text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
            >
              Roofing &amp; building work you can rely on.
            </h2>

            <div
              data-about-rule
              aria-hidden="true"
              className="mt-10 h-px w-full max-w-[240px] origin-left bg-clay"
            />

            <p
              data-reveal
              className="mt-6 font-label text-[11px] uppercase tracking-[0.2em] text-ash"
            >
              Serving local homes &amp; properties
            </p>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <p
              data-about-lead
              className="font-display text-[clamp(1.35rem,2.2vw,1.85rem)] leading-[1.4] text-ink"
            >
              Sefton Roofing &amp; General Building is a Macclesfield-based
              roofing and general building business, taking on new roofs,
              repairs and the everyday work that keeps a property sound.
            </p>

            <p
              data-reveal
              className="mt-7 text-base leading-relaxed text-ash sm:text-lg sm:leading-relaxed"
            >
              We work on homes, park homes and outbuildings across the local
              area. The approach is straightforward: the right materials,
              detailing done properly, and the property left tidy at the end of
              it. If you are not certain what the work involves, call and we
              will come and take a look.
            </p>

            {/* Capability rows — hairlines draw in as the group arrives */}
            <dl data-cap-list className="mt-14">
              {capabilities.map((item, i) => (
                <div key={item.id} data-cap-row>
                  <span
                    data-cap-rule
                    aria-hidden="true"
                    className="block h-px w-full origin-left bg-rule"
                  />
                  <div className="flex items-baseline gap-5 py-6 sm:gap-8">
                    <span className="font-label text-[10px] tracking-[0.22em] tabular-nums text-clay">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <dt className="font-display text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
                        {item.title}
                      </dt>
                      <dd className="mt-1.5 text-sm leading-relaxed text-ash sm:text-base">
                        {item.body}
                      </dd>
                    </div>
                  </div>
                </div>
              ))}
              <span
                data-cap-rule
                aria-hidden="true"
                className="block h-px w-full origin-left bg-rule"
              />
            </dl>

            <div
              data-reveal
              className="mt-12 flex flex-col gap-5 rounded-2xl border border-rule bg-sand/70 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8"
            >
              <div>
                <p className="font-label text-[10px] uppercase tracking-[0.22em] text-ash">
                  Speak to us directly
                </p>
                <a
                  href={site.phoneHref}
                  className="mt-2 inline-flex items-center gap-3 font-display text-[clamp(1.6rem,3.2vw,2.25rem)] font-semibold leading-none tracking-[-0.018em] text-ink transition-colors duration-300 hover:text-clay"
                >
                  <PhoneIcon className="h-5 w-5 text-clay" />
                  {site.phoneDisplay}
                </a>
              </div>
              <a
                href="#services"
                className="group inline-flex shrink-0 items-center gap-2 text-[13px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:text-clay"
              >
                View services
                <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Wide plate with a drifting crop, facts card lapped over the corner */}
        <div className="relative mt-20 lg:mt-28">
          <figure className="relative overflow-hidden rounded-2xl">
            <div className="relative aspect-[16/10] w-full sm:aspect-2/1 lg:aspect-[21/9]">
              <Image
                data-about-media
                src="https://images.unsplash.com/photo-1518736346281-76873166a64a?auto=format&fit=crop&w=2000&q=70"
                alt="Close detail of a pitched tiled roof in raking sunlight"
                fill
                sizes="100vw"
                className="scale-[1.12] object-cover"
              />
            </div>
            <figcaption className="absolute left-5 top-5 rounded-full bg-ink/70 px-4 py-2 font-label text-[10px] uppercase tracking-[0.2em] text-bone backdrop-blur-sm">
              Roofline &amp; weatherproofing
            </figcaption>
          </figure>

          <dl
            data-about-card
            className="relative z-10 -mt-12 ml-auto w-[calc(100%-2rem)] rounded-2xl bg-ink p-7 text-bone shadow-[0_30px_60px_-30px_rgba(20,17,14,0.6)] sm:w-[26rem] sm:p-8 lg:absolute lg:bottom-8 lg:right-8 lg:mt-0"
          >
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="border-b border-rule-dark py-4 first:pt-0 last:border-none last:pb-0"
              >
                <dt className="font-label text-[10px] uppercase tracking-[0.22em] text-ash-light">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 font-display text-lg font-medium leading-tight tracking-[-0.015em] sm:text-xl">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Container>
    </section>
  );
}
