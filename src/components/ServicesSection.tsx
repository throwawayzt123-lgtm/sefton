"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { services } from "@/data/services";
import { site } from "@/data/site";
import {
  ScrollTrigger,
  gsap,
  hasFinePointer,
  prefersReducedMotion,
} from "@/lib/gsap";
import { useReveal } from "@/lib/reveal";
import { ArrowIcon, Container, PhoneIcon, SectionLabel } from "./ui";

export default function ServicesSection() {
  const rootRef = useRef<HTMLElement>(null);

  useReveal(rootRef, (kit) => {
    kit.lines("[data-services-heading]", { start: "top 85%" });
    kit.up("[data-services-intro] > *", {
      trigger: "[data-services-intro]",
      start: "top 90%",
      stagger: 0.1,
    });

    if (kit.reduced) return;

    /* Each row uncovers itself: a solid panel slides down off the image. */
    const covers = gsap.utils.toArray<HTMLElement>("[data-service-cover]");
    ScrollTrigger.batch(covers, {
      start: "top 88%",
      once: true,
      onEnter: (batch) =>
        gsap.fromTo(
          batch,
          { scaleY: 1 },
          {
            scaleY: 0,
            duration: 1.1,
            stagger: 0.09,
            ease: "power3.inOut",
          },
        ),
    });

    kit.parallax("[data-service-media]", { amount: 10 });
    kit.up("[data-service-body]", { start: "top 92%", y: 24 });
  });

  /* Desktop flourish: a small chip trails the pointer across each card. */
  useEffect(() => {
    const root = rootRef.current;
    if (!root || !hasFinePointer() || prefersReducedMotion()) return;

    const cards = Array.from(
      root.querySelectorAll<HTMLElement>("[data-service-card]"),
    );
    const cleanups: Array<() => void> = [];

    cards.forEach((card) => {
      const badge = card.querySelector<HTMLElement>("[data-service-badge]");
      if (!badge) return;

      gsap.set(badge, {
        autoAlpha: 0,
        scale: 0.5,
        xPercent: -50,
        yPercent: -50,
      });
      const xTo = gsap.quickTo(badge, "x", { duration: 0.5, ease: "power3" });
      const yTo = gsap.quickTo(badge, "y", { duration: 0.5, ease: "power3" });

      const point = (e: PointerEvent) => {
        const rect = card.getBoundingClientRect();
        return { x: e.clientX - rect.left, y: e.clientY - rect.top };
      };
      const enter = (e: PointerEvent) => {
        const { x, y } = point(e);
        gsap.set(badge, { x, y });
        gsap.to(badge, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.35,
          ease: "power2.out",
        });
      };
      const move = (e: PointerEvent) => {
        const { x, y } = point(e);
        xTo(x);
        yTo(y);
      };
      const leave = () =>
        gsap.to(badge, {
          autoAlpha: 0,
          scale: 0.5,
          duration: 0.3,
          ease: "power2.in",
        });

      card.addEventListener("pointerenter", enter);
      card.addEventListener("pointermove", move);
      card.addEventListener("pointerleave", leave);
      cleanups.push(() => {
        card.removeEventListener("pointerenter", enter);
        card.removeEventListener("pointermove", move);
        card.removeEventListener("pointerleave", leave);
        gsap.killTweensOf(badge);
      });
    });

    return () => cleanups.forEach((fn) => fn());
  }, []);

  return (
    <section
      id="services"
      ref={rootRef}
      className="relative overflow-hidden bg-ink py-24 text-bone sm:py-32 lg:py-40"
    >
      <div
        aria-hidden="true"
        className="grain pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay"
      />

      <Container className="relative">
        <div className="grid gap-y-10 lg:grid-cols-12 lg:items-end lg:gap-x-10">
          <div className="lg:col-span-7">
            <SectionLabel index="02" tone="dark">
              Services
            </SectionLabel>
            <h2
              data-services-heading
              className="mt-8 font-display text-[clamp(2.25rem,4.8vw,4.25rem)] font-semibold leading-[1.06] tracking-[-0.02em] text-bone"
            >
              Roofing &amp; general building services in Macclesfield.
            </h2>
          </div>

          <div data-services-intro className="lg:col-span-4 lg:col-start-9">
            <p className="text-base leading-relaxed text-ash-light">
              Eight core services covering the roof, the roofline, the exterior
              and the finish — for houses, park homes and outbuildings.
            </p>
            <a
              href={site.phoneHref}
              className="group mt-6 inline-flex items-center gap-2.5 text-[13px] font-medium uppercase tracking-[0.14em] text-bone transition-colors duration-300 hover:text-clay-soft"
            >
              <PhoneIcon className="text-clay-soft" />
              {site.phoneDisplay}
            </a>
          </div>
        </div>
      </Container>

      {/* Keyword band — decorative echo of the list below */}
      <div
        aria-hidden="true"
        className="relative mt-16 border-y border-rule-dark py-5 [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)] lg:mt-20"
      >
        <div className="flex w-max animate-[marqueeX_46s_linear_infinite] motion-reduce:animate-none">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {services.map((service) => (
                <span key={service.id} className="flex items-center">
                  <span className="whitespace-nowrap px-7 font-display text-lg italic text-bone/55 sm:text-xl">
                    {service.title}
                  </span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-clay" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <Container className="relative">
        <div className="mt-16 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-24 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-16">
          {services.map((service, i) => {
            const wide = service.layout === "wide";
            return (
              <article
                key={service.id}
                data-service-card
                className={`group relative flex flex-col ${
                  wide ? "lg:col-span-6" : "lg:col-span-3"
                }`}
              >
                <a
                  href="#contact"
                  className="absolute inset-0 z-10 rounded-2xl"
                  aria-label={`Enquire about ${service.title}`}
                />

                <div className="relative overflow-hidden rounded-2xl bg-ink-soft">
                  <div
                    className={`relative w-full ${
                      wide ? "aspect-16/10" : "aspect-4/5"
                    }`}
                  >
                    <Image
                      data-service-media
                      src={service.image}
                      alt={service.alt}
                      fill
                      sizes="(min-width: 1024px) 45vw, (min-width: 640px) 50vw, 100vw"
                      className="scale-[1.12] object-cover saturate-[0.72] transition-[transform,filter] duration-[1200ms] ease-out will-change-transform group-hover:scale-[1.17] group-hover:saturate-100"
                    />
                  </div>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/5 to-transparent opacity-85 transition-opacity duration-500 group-hover:opacity-45"
                  />
                  <span
                    data-service-cover
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 origin-bottom scale-y-0 bg-ink"
                  />
                </div>

                <div data-service-body className="mt-6 flex flex-1 flex-col">
                  <div className="flex items-baseline justify-between gap-4 border-t border-rule-dark pt-5 transition-colors duration-500 group-hover:border-clay/70">
                    <h3
                      className={`font-display font-medium leading-tight tracking-[-0.015em] text-bone transition-transform duration-500 group-hover:translate-x-1 ${
                        wide ? "text-2xl sm:text-3xl" : "text-xl sm:text-2xl"
                      }`}
                    >
                      {service.title}
                    </h3>
                    <span className="shrink-0 font-label text-[11px] tabular-nums tracking-[0.24em] text-bone/30 transition-colors duration-500 group-hover:text-clay-soft">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="mt-3.5 max-w-prose text-sm leading-relaxed text-ash-light">
                    {service.summary}
                  </p>
                </div>

                {/* Pointer-following chip (desktop only, hidden until hover) */}
                <span
                  data-service-badge
                  aria-hidden="true"
                  className="pointer-events-none invisible absolute left-0 top-0 z-20 hidden h-[5.5rem] w-[5.5rem] items-center justify-center gap-1 rounded-full bg-clay font-label text-[10px] uppercase tracking-[0.18em] text-bone opacity-0 lg:flex"
                >
                  Enquire
                  <ArrowIcon className="h-3 w-3" />
                </span>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
