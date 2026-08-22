"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import type { ClientConfig } from "@/data/clients";
import {
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";
import { ArrowIcon, Container, PhoneIcon } from "./ui";

/** Panels alternate down the hero: left → right → left → right … */
const alignOf = (i: number) => (i % 2 === 0 ? "left" : "right") as Align;
/** Direction each panel's copy travels in from, and back out to. */
const dirOf = (i: number) => (i % 2 === 0 ? -1 : 1);

type Align = "left" | "right";

/**
 * Seeks closer together than this land on the same decoded frame, so issuing
 * them only burns decoder time. The hero clip runs at 12fps.
 */
const MIN_SEEK_DELTA = 1 / 26;

/* -------------------------------------------------------------------------- */

function CornerTick({ position }: { position: string }) {
  return (
    <span
      aria-hidden="true"
      className={`absolute h-3.5 w-3.5 border-bone/40 ${position}`}
    />
  );
}

/** Small numbered marker that mirrors itself on right-aligned panels. */
function PhaseMeta({
  index,
  total,
  align,
  children,
}: {
  index: number;
  total: number;
  align: Align;
  children: ReactNode;
}) {
  return (
    <p
      data-line
      className={`flex items-center gap-3 font-label text-[10px] uppercase tracking-[0.26em] text-bone/70 sm:text-[11px] ${
        align === "right" ? "flex-row-reverse" : ""
      }`}
    >
      <span className="text-clay-soft">
        {String(index + 1).padStart(2, "0")}
        <span className="text-bone/40">
          /{String(total).padStart(2, "0")}
        </span>
      </span>
      <span aria-hidden="true" className="h-px w-8 bg-clay/70 sm:w-12" />
      <span>{children}</span>
    </p>
  );
}

function PhaseShell({
  index,
  align,
  children,
}: {
  index: number;
  align: Align;
  children: ReactNode;
}) {
  const right = align === "right";
  return (
    <div
      data-phase={index}
      className="hero-phase absolute inset-0 flex flex-col justify-end pb-32 sm:pb-36 lg:justify-center lg:pb-0"
    >
      <div
        className={`flex w-full max-w-[46rem] flex-col ${
          right ? "ml-auto items-end text-right" : "mr-auto items-start text-left"
        }`}
      >
        {children}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */

/**
 * Cinematic hero: the video is a scroll-scrubbed background.
 *
 * The section is a tall scroll track; the stage inside it is `position: sticky`
 * so the frame stays in view while ScrollTrigger drives a proxy object that
 * writes straight to `video.currentTime`. No React state is touched per frame.
 */
export default function HeroScrollVideo({ client }: { client: ClientConfig }) {
  const trackRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [reduced, setReduced] = useState(false);

  const { hero } = client.copy;
  /** Opening panel plus each storytelling phase. */
  const panelCount = hero.phases.length + 1;

  /* Reduced motion is a runtime question, so resolve it after mount. */
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useIsomorphicLayoutEffect(() => {
    const track = trackRef.current;
    const video = videoRef.current;
    if (!track || !video) return;

    video.pause();

    /* ---- Reduced motion: hold the opening frame, show the copy as-is ---- */
    if (reduced || prefersReducedMotion()) {
      const showFirstFrame = () => {
        try {
          video.currentTime = 0.05;
        } catch {
          /* seeking before metadata — ignore, the listener retries */
        }
      };
      if (video.readyState >= 1) showFirstFrame();
      else
        video.addEventListener("loadedmetadata", showFirstFrame, { once: true });
      return () => video.removeEventListener("loadedmetadata", showFirstFrame);
    }

    let built = false;
    let disposeSeeker: (() => void) | null = null;

    const ctx = gsap.context(() => {
      /* ---------------- Overlay copy: scroll-linked phases ---------------- */
      const panels = gsap.utils.toArray<HTMLElement>("[data-phase]", track);
      const linesOf = (i: number) =>
        gsap.utils.toArray<HTMLElement>(
          `[data-phase="${i}"] [data-line]`,
          track,
        );

      gsap.set(panels.slice(1), { autoAlpha: 0 });
      gsap.set(panels[0], { autoAlpha: 1 });

      /* One-off entrance for the opening panel (not scroll-linked). */
      gsap.from(linesOf(0), {
        autoAlpha: 0,
        x: dirOf(0) * 70,
        duration: 1.15,
        stagger: 0.1,
        delay: 0.25,
        ease: "power3.out",
        overwrite: false,
      });

      /* Master timeline, 100 units long — 1 unit = 1% of the hero scroll. */
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: track,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
        },
      });

      tl.to("[data-scroll-cue]", { autoAlpha: 0, duration: 8 }, 2);
      tl.fromTo(
        "[data-hero-progress]",
        { scaleX: 0 },
        { scaleX: 1, duration: 100 },
        0,
      );

      /* Copy slides in from the side it is anchored to, and leaves the same
         way — the panel's own fade keeps the hand-off clean. */
      const phaseIn = (i: number, at: number) => {
        tl.to(panels[i], { autoAlpha: 1, duration: 4 }, at);
        tl.fromTo(
          linesOf(i),
          { x: dirOf(i) * 120, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 9, stagger: 0.9 },
          at,
        );
      };
      const phaseOut = (i: number, at: number) => {
        tl.to(
          linesOf(i),
          { x: dirOf(i) * 100, autoAlpha: 0, duration: 8, stagger: 0.6 },
          at,
        );
        tl.to(panels[i], { autoAlpha: 0, duration: 4 }, at + 5);
      };

      /* Panels share the track evenly, so the schedule holds for any count. */
      const slot = 100 / panels.length;
      panels.forEach((_, i) => {
        if (i > 0) phaseIn(i, i * slot + slot * 0.04);
        if (i < panels.length - 1) phaseOut(i, (i + 1) * slot - slot * 0.32);
      });
      tl.to({}, { duration: 100 }, 0); // hold the timeline open to 100 units

      /* ---------------- Video playhead, driven by the same scroll --------- */
      const build = () => {
        if (built || !Number.isFinite(video.duration) || video.duration <= 0) {
          return;
        }
        built = true;

        // Force the browser to decode and paint frame one before any scrolling.
        if (video.currentTime === 0) video.currentTime = 0.05;

        let target = 0;
        let seeking = false;
        let seekStartedAt = 0;
        let ticking = false;

        const applySeek = () => {
          const duration = video.duration;
          if (!Number.isFinite(duration)) return;
          // Stop a hair short of the end; some browsers stall on the last frame.
          const t = gsap.utils.clamp(0, duration - 0.05, target);
          // Never stack seeks — queueing them is what makes scrubbing lurch.
          // The timeout is stuck-decoder recovery only, not a throttle.
          if (seeking && performance.now() - seekStartedAt < 600) return;
          // Below roughly one frame there is nothing new to show.
          if (Math.abs(video.currentTime - t) < MIN_SEEK_DELTA) return;
          seeking = true;
          seekStartedAt = performance.now();
          video.currentTime = t;
        };

        const onSeeked = () => {
          seeking = false;
        };

        video.addEventListener("seeked", onSeeked);
        video.addEventListener("error", onSeeked);

        /* The seek loop only runs while the hero is actually on screen —
           there is no reason to poll the decoder from the footer. */
        const setTicking = (on: boolean) => {
          if (on === ticking) return;
          ticking = on;
          if (on) gsap.ticker.add(applySeek);
          else gsap.ticker.remove(applySeek);
        };
        setTicking(true);

        const visibility = ScrollTrigger.create({
          trigger: track,
          start: "top bottom",
          end: "bottom top",
          onToggle: (self) => setTicking(self.isActive),
        });

        disposeSeeker = () => {
          setTicking(false);
          visibility.kill();
          video.removeEventListener("seeked", onSeeked);
          video.removeEventListener("error", onSeeked);
        };

        const playhead = { time: 0 };
        gsap.to(playhead, {
          time: () => video.duration,
          ease: "none",
          scrollTrigger: {
            trigger: track,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
          onUpdate: () => {
            target = playhead.time;
          },
        });

        ScrollTrigger.refresh();
      };

      if (video.readyState >= 1) build();
      video.addEventListener("loadedmetadata", build);
      // Late-arriving layout (fonts, images) can shift the track height.
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener("load", onLoad);

      return () => {
        video.removeEventListener("loadedmetadata", build);
        window.removeEventListener("load", onLoad);
      };
    }, track);

    return () => {
      disposeSeeker?.();
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      id="home"
      ref={trackRef}
      data-reduced={reduced ? "true" : "false"}
      className="hero-track relative bg-ink"
      aria-label="Introduction"
    >
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <video
          ref={videoRef}
          src={client.heroVideo}
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
          // Tune `object-position` here if the crop favours the wrong part
          // of the frame on narrow screens (e.g. object-[62%_center]).
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Deliberately light grading — enough for legible type, no more.
            Both gradients live on one layer: everything stacked over the
            video is recomposited on every seek, so layer count is a real
            cost here. The grain the other sections use is deliberately
            absent — a full-viewport `mix-blend-overlay` over a scrubbing
            video is the single most expensive thing that could sit here. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(to_top,rgba(20,17,14,0.8),rgba(20,17,14,0.15)_50%,rgba(20,17,14,0.3)),radial-gradient(120%_90%_at_50%_50%,transparent_35%,rgba(20,17,14,0.5)_100%)]"
        />

        {/* Architectural frame with corner ticks */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border border-bone/15 sm:inset-5 lg:inset-6"
        >
          <CornerTick position="-left-px -top-px border-l border-t" />
          <CornerTick position="-right-px -top-px border-r border-t" />
          <CornerTick position="-bottom-px -left-px border-b border-l" />
          <CornerTick position="-bottom-px -right-px border-b border-r" />
        </div>

        {/* Vertical edge label — only where there is margin to spare */}
        <span
          aria-hidden="true"
          className="absolute left-9 top-1/2 hidden -translate-y-1/2 font-label text-[10px] uppercase tracking-[0.34em] text-bone/45 [writing-mode:vertical-rl] 2xl:block"
        >
          {client.phoneDisplay}
        </span>

        {/* ------------------------------------------------ Copy phases */}
        <div className="relative z-10 h-full">
          <Container className="h-full">
            <div className="relative h-full">
              {/* Opening panel */}
              <PhaseShell index={0} align={alignOf(0)}>
                <PhaseMeta index={0} total={panelCount} align={alignOf(0)}>
                  {hero.eyebrow}
                </PhaseMeta>

                <h1
                  data-line
                  className="mt-7 font-display text-[clamp(2.6rem,5.6vw,4.75rem)] font-semibold leading-[0.96] tracking-[-0.02em] text-bone"
                >
                  {hero.headlineLead}
                  <br />
                  <span className="italic text-clay-soft">
                    {hero.headlineAccent}
                  </span>
                </h1>

                <p
                  data-line
                  className="mt-8 max-w-xl text-base leading-relaxed text-bone/85 sm:text-lg"
                >
                  {hero.sub}
                </p>

                <div
                  data-line
                  className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
                >
                  <a
                    href="#contact"
                    className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-bone px-7 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-ink transition-colors duration-300 hover:bg-clay hover:text-bone"
                  >
                    {hero.primaryCta}
                    <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                  <a
                    href={client.phoneHref}
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-bone/35 px-7 py-4 text-[13px] font-medium tracking-[0.08em] text-bone transition-colors duration-300 hover:border-bone hover:bg-bone hover:text-ink"
                  >
                    <PhoneIcon />
                    {client.phoneDisplay}
                  </a>
                </div>
              </PhaseShell>

              {/* Storytelling panels */}
              {hero.phases.map((phase, phaseIndex) => {
                const index = phaseIndex + 1;
                const align = alignOf(index);
                return (
                  <PhaseShell key={phase.meta} index={index} align={align}>
                    <PhaseMeta index={index} total={panelCount} align={align}>
                      {phase.meta}
                    </PhaseMeta>

                    <p
                      data-line
                      className="mt-7 font-display text-[clamp(1.9rem,5.2vw,3.9rem)] font-semibold leading-[1.08] tracking-[-0.018em] text-bone"
                    >
                      {phase.lines.map((line, lineIndex) => (
                        <span key={line}>
                          {lineIndex > 0 ? (
                            <br className="hidden sm:block" />
                          ) : null}
                          {lineIndex > 0 ? " " : null}
                          {line}
                        </span>
                      ))}
                    </p>

                    {phase.body ? (
                      <p
                        data-line
                        className="mt-7 max-w-lg text-base leading-relaxed text-bone/80"
                      >
                        {phase.body}
                      </p>
                    ) : null}

                    {phase.cta ? (
                      <div data-line className="mt-10">
                        <a
                          href="#contact"
                          className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-clay px-7 py-4 text-[13px] font-medium uppercase tracking-[0.14em] text-bone transition-colors duration-300 hover:bg-bone hover:text-ink"
                        >
                          {phase.cta}
                          <ArrowIcon className="transition-transform duration-300 group-hover:translate-x-1" />
                        </a>
                      </div>
                    ) : null}
                  </PhaseShell>
                );
              })}
            </div>
          </Container>
        </div>

        {/* ------------------------------------------------ Bottom furniture */}
        <div className="pointer-events-none absolute inset-x-0 bottom-6 z-20 sm:bottom-8 lg:bottom-10">
          <Container>
            <div className="mb-3 flex items-end justify-between gap-6">
              <p className="hidden font-label text-[10px] uppercase tracking-[0.24em] text-bone/55 sm:block">
                {client.serviceArea}
              </p>
              <div
                data-scroll-cue
                aria-hidden="true"
                className="mx-auto flex items-center gap-3 sm:mx-0 sm:ml-auto"
              >
                <span className="font-label text-[9px] uppercase tracking-[0.3em] text-bone/65">
                  Scroll
                </span>
                <span className="relative block h-8 w-px overflow-hidden bg-bone/25">
                  <span className="absolute inset-x-0 top-0 h-3 animate-[heroCue_2.2s_ease-in-out_infinite] bg-clay-soft motion-reduce:animate-none" />
                </span>
              </div>
            </div>
            <div className="h-px w-full bg-bone/15">
              <span
                data-hero-progress
                aria-hidden="true"
                className="block h-px w-full origin-left scale-x-0 bg-clay"
              />
            </div>
          </Container>
        </div>
      </div>

      {/* Reduced motion: the storytelling lines stay readable, without scrub. */}
      {reduced ? (
        <div className="border-t border-ink-line bg-ink py-16">
          <Container>
            <div className="grid gap-10 sm:grid-cols-3">
              {hero.phases.map((phase) => (
                <div key={phase.meta}>
                  <p className="font-display text-2xl font-semibold leading-snug tracking-[-0.015em] text-bone">
                    {phase.lines.join(" ")}
                  </p>
                  {phase.body ? (
                    <p className="mt-3 text-sm leading-relaxed text-ash-light">
                      {phase.body}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </Container>
        </div>
      ) : null}
    </section>
  );
}
