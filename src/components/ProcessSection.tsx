"use client";

import { useRef } from "react";
import type { ClientConfig } from "@/data/clients";
import { useReveal } from "@/lib/reveal";
import { ArrowIcon, Container, PhoneIcon, SectionLabel } from "./ui";

/**
 * How a job actually runs, start to finish.
 *
 * Describes the sequence of work only — no promises about timescales,
 * pricing or guarantees, none of which were supplied.
 */
export default function ProcessSection({ client }: { client: ClientConfig }) {
  const rootRef = useRef<HTMLElement>(null);
  const { steps, heading, intro } = client.copy.process;

  useReveal(rootRef, (kit) => {
    kit.lines("[data-process-heading]", { start: "top 85%" });
    kit.up("[data-process-intro]", { start: "top 90%", y: 22 });
    kit.draw("[data-process-track]", { start: "top 85%", duration: 1.4 });
    kit.up("[data-process-step]", {
      trigger: "[data-process-grid]",
      start: "top 82%",
      y: 30,
      stagger: 0.14,
    });
    kit.up("[data-process-cta]", { start: "top 92%", y: 20 });
  });

  return (
    <section
      ref={rootRef}
      aria-labelledby="process-heading"
      className="relative overflow-hidden bg-sand py-20 sm:py-28 lg:py-36"
    >
      <Container>
        <div className="grid gap-y-6 lg:grid-cols-12 lg:items-end lg:gap-x-12">
          <div className="lg:col-span-7">
            <SectionLabel index="03">How it works</SectionLabel>
            <h2
              id="process-heading"
              data-process-heading
              className="mt-7 font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            >
              {heading}
            </h2>
          </div>
          <p
            data-process-intro
            className="text-[15px] leading-relaxed text-ash sm:text-base lg:col-span-4 lg:col-start-9"
          >
            {intro}
          </p>
        </div>

        <div className="relative mt-12 lg:mt-20">
          {/* Rule the numbers sit on */}
          <span
            data-process-track
            aria-hidden="true"
            className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-ink/15 lg:block"
          />

          <ol
            data-process-grid
            className="relative grid gap-10 sm:gap-12 lg:grid-cols-3 lg:gap-10"
          >
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-process-step
                className="relative flex gap-5 lg:block"
              >
                <div className="flex flex-col items-center lg:block">
                  <span className="relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-ink/15 bg-bone font-display text-lg font-semibold text-ink shadow-[0_10px_24px_-12px_rgba(20,17,14,0.4)]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {/* Connector on stacked layouts */}
                  {i < steps.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="mt-2 w-px flex-1 bg-ink/15 lg:hidden"
                    />
                  ) : null}
                </div>

                <div className="flex-1 pb-2 lg:mt-7 lg:pb-0">
                  <h3 className="font-display text-xl font-semibold leading-tight tracking-[-0.015em] text-ink sm:text-2xl">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 max-w-sm text-[15px] leading-relaxed text-ash">
                    {step.body}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          data-process-cta
          className="mt-14 flex flex-col items-start gap-5 rounded-2xl border border-ink/10 bg-bone p-6 shadow-[0_24px_60px_-40px_rgba(20,17,14,0.5)] sm:flex-row sm:items-center sm:justify-between sm:p-8 lg:mt-20"
        >
          <div>
            <p className="font-display text-xl font-semibold tracking-[-0.015em] text-ink sm:text-2xl">
              Start with a conversation.
            </p>
            <p className="mt-1.5 text-sm text-ash">
              {client.serviceArea}
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <a
              href={client.phoneHref}
              className="inline-flex items-center justify-center gap-2.5 rounded-full bg-clay px-7 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-bone transition-colors duration-300 hover:bg-ink"
            >
              <PhoneIcon />
              {client.phoneDisplay}
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-7 py-4 text-[13px] font-medium uppercase tracking-[0.12em] text-ink transition-colors duration-300 hover:border-ink/50 hover:bg-ink/[0.04]"
            >
              Get a Quote
              <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
