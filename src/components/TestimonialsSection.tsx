"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { testimonials } from "@/data/testimonials";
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

export default function TestimonialsSection() {
  const rootRef = useRef<HTMLElement>(null);
  const quoteRef = useRef<HTMLDivElement>(null);
  const busyRef = useRef(false);
  const autoRef = useRef<gsap.core.Tween | null>(null);
  /** Once someone drives it themselves, the timer stays off for good. */
  const stoppedRef = useRef(false);
  const [index, setIndex] = useState(0);

  const total = testimonials.length;
  const active = testimonials[index];

  useReveal(rootRef, (kit) => {
    kit.lines("[data-testimonials-heading]", { start: "top 85%" });
    kit.up("[data-quote-text]", { start: "top 80%", y: 34, duration: 1 });
    kit.up("[data-quote-attrib]", { start: "top 90%", y: 20 });
    kit.up("[data-testimonial-pick]", {
      trigger: "[data-testimonial-picks]",
      start: "top 90%",
      y: 20,
      stagger: 0.1,
    });
    kit.parallax("[data-quote-glyph]", { amount: 26, trigger: rootRef.current });
    kit.up("[data-testimonials-controls]", { start: "top 92%", y: 18 });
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
        yPercent: -8,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          setIndex(target);
          gsap.fromTo(
            el,
            { autoAlpha: 0, yPercent: 10 },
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
      className="relative overflow-hidden bg-sand py-24 sm:py-32 lg:py-40"
      onPointerEnter={holdTimer}
      onPointerLeave={releaseTimer}
      onFocusCapture={holdTimer}
      onBlurCapture={releaseTimer}
    >
      {/* Oversized ghost quote mark, drifting behind the content */}
      <span
        data-quote-glyph
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 right-[-2vw] select-none font-display text-[38vw] leading-none text-ink/4.5 sm:-top-24 lg:text-[26vw]"
      >
        &rdquo;
      </span>

      <Container className="relative">
        <div className="grid gap-y-12 lg:grid-cols-12 lg:gap-x-12">
          {/* Left rail */}
          <div className="lg:col-span-4">
            <SectionLabel index="03">Testimonials</SectionLabel>
            <h2
              data-testimonials-heading
              className="mt-8 font-display text-[clamp(2.25rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-ink"
            >
              In our customers&rsquo; words.
            </h2>

            <div
              data-testimonials-controls
              className="mt-10 flex items-center gap-4"
            >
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
              <span className="ml-2 font-label text-[11px] tabular-nums tracking-[0.2em] text-ash">
                {String(index + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Featured quote */}
          <div className="lg:col-span-7 lg:col-start-6">
            <div ref={quoteRef} aria-live="polite">
              <figure>
                <blockquote
                  data-quote-text
                  className="font-display text-[clamp(1.5rem,3.1vw,2.6rem)] font-medium leading-[1.3] tracking-[-0.015em] text-ink"
                >
                  {active.quote}
                </blockquote>
                <figcaption
                  data-quote-attrib
                  className="mt-9 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule pt-6"
                >
                  <span className="text-base font-medium text-ink">
                    {active.name}
                  </span>
                  <span aria-hidden="true" className="h-3 w-px bg-ink/25" />
                  <span className="text-sm text-ash">{active.location}</span>
                  <span className="ml-auto font-label text-[10px] uppercase tracking-[0.2em] text-clay">
                    {active.job}
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* Selectors — the active card's hairline doubles as the timer */}
        <div
          data-testimonial-picks
          className="mt-16 grid gap-5 sm:grid-cols-3 lg:mt-24"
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
                className="group relative pt-5 text-left"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px bg-ink/15"
                />
                <span
                  data-pick-progress={i}
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-clay"
                />
                <span
                  className={`font-label text-[10px] uppercase tracking-[0.22em] transition-colors duration-300 ${
                    isActive ? "text-clay" : "text-ash"
                  }`}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span
                  className={`mt-3 block font-display text-xl font-medium leading-tight tracking-[-0.015em] transition-colors duration-300 sm:text-2xl ${
                    isActive ? "text-ink" : "text-ink/55 group-hover:text-ink"
                  }`}
                >
                  {item.job}
                </span>
                <span className="mt-2 block text-sm text-ash">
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
