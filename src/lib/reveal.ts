"use client";

import type { RefObject } from "react";
import {
  gsap,
  SplitText,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "./gsap";

type Target = gsap.DOMTarget;

type LinesOptions = {
  start?: string;
  stagger?: number;
  duration?: number;
  delay?: number;
};

type UpOptions = {
  start?: string;
  y?: number;
  duration?: number;
  stagger?: number;
  /** Animate the whole set off one trigger so the stagger actually reads. */
  trigger?: Target;
};

type ParallaxOptions = {
  /** Total travel in percent of the element's own height. */
  amount?: number;
  trigger?: Target;
};

export type RevealKit = {
  reduced: boolean;
  /** Masked, line-by-line rise. For headings and pull quotes. */
  lines: (target: Target, options?: LinesOptions) => void;
  /** Fade and lift. For supporting copy, cards and panels. */
  up: (target: Target, options?: UpOptions) => void;
  /** Hairline that draws out from its left edge. */
  draw: (target: Target, options?: { start?: string; duration?: number }) => void;
  /** Scroll-linked drift, for images inside a cropped frame. */
  parallax: (target: Target, options?: ParallaxOptions) => void;
};

/**
 * Shared scroll-reveal vocabulary.
 *
 * Every section composes the same handful of moves, so the page reads as one
 * piece of work rather than five different animation experiments. Each helper
 * is a no-op when the visitor asks for reduced motion, and everything is torn
 * down together — including SplitText's DOM surgery, which `gsap.context`
 * does not undo on its own.
 */
export function useReveal(
  rootRef: RefObject<HTMLElement | null>,
  build: (kit: RevealKit) => void,
  deps: unknown[] = [],
) {
  useIsomorphicLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const splits: SplitText[] = [];
    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      const kit: RevealKit = {
        reduced,

        lines(target, options = {}) {
          const {
            start = "top 85%",
            stagger = 0.11,
            duration = 1,
            delay = 0,
          } = options;
          if (reduced) return;

          // `autoSplit` re-splits after web fonts land and on resize, so the
          // line boxes never end up measured against the fallback face.
          const split = SplitText.create(target, {
            type: "lines",
            mask: "lines",
            autoSplit: true,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 115,
                duration,
                delay,
                stagger,
                ease: "power3.out",
                scrollTrigger: { trigger: self.elements[0], start },
              }),
          });
          splits.push(split);
        },

        up(target, options = {}) {
          const {
            start = "top 88%",
            y = 26,
            duration = 0.9,
            stagger = 0.09,
            trigger,
          } = options;
          if (reduced) return;

          const elements = gsap.utils.toArray<HTMLElement>(target);
          if (!elements.length) return;

          if (trigger) {
            gsap.fromTo(
              elements,
              { autoAlpha: 0, y },
              {
                autoAlpha: 1,
                y: 0,
                duration,
                stagger,
                ease: "power2.out",
                scrollTrigger: { trigger, start },
              },
            );
            return;
          }

          elements.forEach((el) => {
            gsap.fromTo(
              el,
              { autoAlpha: 0, y },
              {
                autoAlpha: 1,
                y: 0,
                duration,
                ease: "power2.out",
                scrollTrigger: { trigger: el, start },
              },
            );
          });
        },

        draw(target, options = {}) {
          const { start = "top 90%", duration = 1.1 } = options;
          if (reduced) return;
          gsap.utils.toArray<HTMLElement>(target).forEach((el) => {
            gsap.fromTo(
              el,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration,
                ease: "power2.inOut",
                scrollTrigger: { trigger: el, start },
              },
            );
          });
        },

        parallax(target, options = {}) {
          const { amount = 12, trigger } = options;
          if (reduced) return;
          gsap.utils.toArray<HTMLElement>(target).forEach((el) => {
            gsap.fromTo(
              el,
              { yPercent: -amount / 2 },
              {
                yPercent: amount / 2,
                ease: "none",
                scrollTrigger: {
                  trigger: trigger ?? el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });
        },

      };

      build(kit);
    }, root);

    return () => {
      splits.forEach((split) => split.revert());
      ctx.revert();
    };
  }, deps);
}
