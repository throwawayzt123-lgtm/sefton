"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ClientConfig } from "@/data/clients";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import { Container, SectionLabel } from "./ui";

const AUTO_ADVANCE_SECONDS = 8;

function Chevron({ direction }: { direction: "prev" | "next" }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
      className={`h-4 w-4 ${direction === "prev" ? "rotate-180" : ""}`}
    >
      <path
        d="M7 4l6 6-6 6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function TestimonialsSection({
  client,
}: {
  client: ClientConfig;
}) {
  const rootRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const autoRef = useRef<gsap.core.Tween | null>(null);
  /** Once someone drives it themselves, the timer stays off for good. */
  const stoppedRef = useRef(false);
  const [index, setIndex] = useState(0);

  const testimonials = client.testimonials;
  const total = testimonials.length;
  const active = testimonials[index];

  useReveal(rootRef, (kit) => {
    kit.lines("[data-testimonials-heading]", { start: "top 85%" });
    kit.up("[data-testimonials-controls]", { start: "top 92%", y: 18 });
    kit.up("[data-quote-card]", { start: "top 82%", y: 36, duration: 1 });
    kit.up("[data-testimonial-pick]", {
      trigger: "[data-testimonial-picks]",
      start: "top 90%",
      y: 20,
      stagger: 0.1,
    });
  });

  const goTo = useCallback(
    (next: number, manual = false) => {
      if (manual) {
        stoppedRef.current = true;
        autoRef.current?.kill();
        autoRef.current = null;
      }

      const target = ((next % total) + total) % total;
      if (target === index) return;

      const el = quoteRef.current;
      if (!el || prefersReducedMotion()) {
        setIndex(target);
        return;
      }
      if (busyRef.current) return;
      busyRef.current = true;

      gsap.to(el, {
        autoAlpha: 0,
        yPercent: -6,
        duration: 0.28,
        ease: "power2.in",
        onComplete: () => {
          setIndex(target);
          gsap.fromTo(
            el,
            { autoAlpha: 0, yPercent: 8 },
            {
              autoAlpha: 1,
              yPercent: 0,
              duration: 0.6,
              ease: "power3.out",
              onComplete: () => {
                busyRef.current = false;
              },
            },
          );
        },
      });
    },
    [index, total],
  );

  /* Timed advance, visualised by the active card's top hairline. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const bars = root.querySelectorAll<HTMLElement>("[data-pick-progress]");
    const bar = root.querySelector<HTMLElement>(
      `[data-pick-progress="${index}"]`,
    );
    gsap.set(bars, { scaleX: 0 });
    if (!bar) return;

    // No timer running: the active hairline is simply drawn in full.
    if (total < 2 || stoppedRef.current || prefersReducedMotion()) {
      gsap.set(bar, { scaleX: 1 });
      return;
    }

    const tween = gsap.to(bar, {
      scaleX: 1,
      duration: AUTO_ADVANCE_SECONDS,
      ease: "none",
      onComplete: () => goTo(index + 1),
    });
    autoRef.current = tween;

    return () => {
      tween.kill();
      if (autoRef.current === tween) autoRef.current = null;
    };
  }, [index, total, goTo]);

  const holdTimer = () => autoRef.current?.pause();
  const releaseTimer = () => {
    if (!stoppedRef.current) autoRef.current?.resume();
  };

  return (
    <section
      id="testimonials"
      ref={rootRef}
      className="relative overflow-hidden bg-bone py-20 sm:py-28 lg:py-36"
      onPointerEnter={holdTimer}
      onPointerLeave={releaseTimer}
      onFocusCapture={holdTimer}
      onBlurCapture={releaseTimer}
    >
      <Container>
        {/* Header */}
        <div className="flex flex-col gap-7 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel index="04">Testimonials</SectionLabel>
            <h2
              data-testimonials-heading
              className="mt-7 max-w-xl font-display text-[clamp(2rem,4.2vw,3.5rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-ink"
            >
              {client.copy.testimonials.heading}
            </h2>
          </div>

          <div
            data-testimonials-controls
            className="flex shrink-0 items-center gap-3"
          >
            <span className="mr-2 font-label text-[11px] tabular-nums tracking-[0.2em] text-ash">
              {String(index + 1).padStart(2, "0")} /{" "}
              {String(total).padStart(2, "0")}
            </span>
            <button
              type="button"
              onClick={() => goTo(index - 1, true)}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bone"
            >
              <Chevron direction="prev" />
            </button>
            <button
              type="button"
              onClick={() => goTo(index + 1, true)}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ink/20 text-ink transition-colors duration-300 hover:border-ink hover:bg-ink hover:text-bone"
            >
              <Chevron direction="next" />
            </button>
          </div>
        </div>

        {/* Featured quote */}
        <div
          data-quote-card
          className="relative mt-10 overflow-hidden rounded-3xl bg-sand px-6 py-10 sm:px-12 sm:py-14 lg:mt-14 lg:px-16 lg:py-16"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -right-4 -top-10 select-none font-display text-[13rem] leading-none text-clay/10 sm:text-[18rem]"
          >
            &rdquo;
          </span>

          <div ref={quoteRef} aria-live="polite" className="relative">
            <figure>
              <blockquote className="max-w-4xl font-display text-[clamp(1.35rem,2.9vw,2.4rem)] font-medium leading-[1.35] tracking-[-0.015em] text-ink">
                {active.quote}
              </blockquote>
              <figcaption className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-3">
                <span
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-clay font-display text-base font-semibold text-bone"
                >
                  {active.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-[15px] font-medium text-ink">
                    {active.name}
                  </span>
                  <span className="block text-sm text-ash">
                    {active.location}
                  </span>
                </span>
                <span className="ml-auto rounded-full border border-ink/15 px-4 py-2 font-label text-[10px] uppercase tracking-[0.18em] text-ash">
                  {active.job}
                </span>
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Selectors — the active card's hairline doubles as the timer */}
        <div
          data-testimonial-picks
          className="mt-6 grid gap-4 sm:grid-cols-3 lg:mt-8"
        >
          {testimonials.map((item, i) => {
            const isActive = i === index;
            return (
              <button
                key={item.id}
                type="button"
                data-testimonial-pick
                onClick={() => goTo(i, true)}
                aria-pressed={isActive}
                className={`group relative rounded-2xl border px-5 pb-5 pt-6 text-left transition-colors duration-300 ${
                  isActive
                    ? "border-ink/15 bg-sand/70"
                    : "border-rule bg-transparent hover:border-ink/25 hover:bg-sand/40"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px bg-ink/10"
                />
                <span
                  data-pick-progress={i}
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px origin-left scale-x-0 bg-clay"
                />
                <span
                  className={`font-label text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? "text-clay" : "text-ash"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-2.5 block font-display text-lg font-medium leading-tight tracking-[-0.015em] transition-colors duration-300 sm:text-xl ${
                    isActive ? "text-ink" : "text-ink/55 group-hover:text-ink"
                  }`}
                >
                  {item.job}
                </span>
                <span className="mt-1.5 block text-sm text-ash">
                  {item.name}, {item.location}
                </span>
              </button>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
