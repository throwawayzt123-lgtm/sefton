"use client";

import Image from "next/image";
import { useRef } from "react";
import type { ClientConfig } from "@/data/clients";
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

const PRIMARY_IMAGE =
  "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?auto=format&fit=crop&w=1200&q=72";
const SECONDARY_IMAGE =
  "https://images.unsplash.com/photo-1518736346281-76873166a64a?auto=format&fit=crop&w=900&q=72";

export default function AboutSection({ client }: { client: ClientConfig }) {
  const rootRef = useRef<HTMLElement>(null);

  useReveal(rootRef, (kit) => {
    kit.lines("[data-about-heading]", { start: "top 82%" });
    kit.lines("[data-about-lead]", { start: "top 85%", stagger: 0.07 });
    kit.up("[data-about-plate]", { start: "top 88%", y: 40, duration: 1.1 });
    kit.up("[data-about-inset]", { start: "top 88%", y: 56, duration: 1.2 });
    kit.parallax("[data-about-media]", { amount: 14 });
    kit.up("[data-reveal]");
    kit.draw("[data-cap-rule]", { start: "top 92%", duration: 0.9 });
    kit.up("[data-cap-row]", {
      trigger: "[data-cap-list]",
      start: "top 84%",
      y: 20,
      stagger: 0.12,
    });
  });

  return (
    <section
      id="about"
      ref={rootRef}
      className="relative overflow-hidden bg-bone py-20 sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid items-center gap-y-14 lg:grid-cols-12 lg:gap-x-16">
          {/* Layered image composition */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div
                data-about-plate
                className="relative overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgba(20,17,14,0.45)]"
              >
                <div className="relative aspect-4/5 w-full sm:aspect-[5/6] lg:aspect-4/5">
                  <Image
                    data-about-media
                    src={PRIMARY_IMAGE}
                    alt="Roofers fitting a new covering on a pitched roof"
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="scale-[1.1] object-cover"
                  />
                </div>
              </div>

              {/* Smaller plate lapping the corner */}
              <div
                data-about-inset
                className="absolute -bottom-8 -right-4 w-36 overflow-hidden rounded-xl border-4 border-bone shadow-[0_24px_48px_-24px_rgba(20,17,14,0.5)] sm:-right-6 sm:w-48 lg:-right-10 lg:w-52"
              >
                <div className="relative aspect-square w-full">
                  <Image
                    src={SECONDARY_IMAGE}
                    alt="Close detail of a pitched tiled roof"
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </div>
              </div>

              <span
                aria-hidden="true"
                className="absolute -left-3 -top-3 h-16 w-16 rounded-tl-2xl border-l-2 border-t-2 border-clay/60 sm:-left-5 sm:-top-5 sm:h-24 sm:w-24"
              />
            </div>
          </div>

          {/* Copy */}
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionLabel index="01">About</SectionLabel>

            <h2
              data-about-heading
              className="mt-7 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            >
              {client.copy.about.heading}
            </h2>

            <p
              data-about-lead
              className="mt-7 font-display text-[clamp(1.2rem,1.9vw,1.6rem)] leading-[1.45] text-ink/90"
            >
              {client.copy.about.lead}
            </p>

            <p
              data-reveal
              className="mt-5 text-base leading-relaxed text-ash sm:text-[17px] sm:leading-[1.75]"
            >
              {client.copy.about.body}
            </p>

            {/* Capability rows */}
            <dl data-cap-list className="mt-10">
              {capabilities.map((item, i) => (
                <div key={item.id} data-cap-row>
                  <span
                    data-cap-rule
                    aria-hidden="true"
                    className="block h-px w-full origin-left bg-rule"
                  />
                  <div className="flex items-baseline gap-5 py-5 sm:gap-7">
                    <span className="font-label text-[10px] tracking-[0.22em] tabular-nums text-clay">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div className="flex-1">
                      <dt className="font-display text-lg font-semibold tracking-[-0.015em] text-ink sm:text-xl">
                        {item.title}
                      </dt>
                      <dd className="mt-1 text-sm leading-relaxed text-ash">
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
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
            >
              <a
                href={client.phoneHref}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-ink px-7 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-bone transition-colors duration-300 hover:bg-clay"
              >
                <PhoneIcon />
                {client.phoneDisplay}
              </a>
              <a
                href="#services"
                className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:border-ink/50 hover:bg-ink/[0.04]"
              >
                View services
                <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
