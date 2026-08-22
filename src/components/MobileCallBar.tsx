"use client";

import { useEffect, useRef, useState } from "react";
import type { ClientConfig } from "@/data/clients";
import { ScrollTrigger, gsap, useIsomorphicLayoutEffect } from "@/lib/gsap";
import { ArrowIcon, PhoneIcon } from "./ui";

/**
 * Persistent call bar for phones and small tablets.
 *
 * On a local trade site the phone call is the conversion, and on mobile the
 * header CTA is a tap away inside a menu. This keeps it one thumb-reach away
 * from the moment the hero is behind them.
 */
export default function MobileCallBar({ client }: { client: ClientConfig }) {
  const barRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  /* Only once the hero is out of the way — it has its own call button. */
  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const hero = document.getElementById("home");
      if (!hero) return;
      ScrollTrigger.create({
        trigger: hero,
        start: "bottom top+=120",
        end: "max",
        onToggle: (self) => setVisible(self.isActive),
      });
    }, barRef);
    return () => ctx.revert();
  }, []);

  /* Keep the footer clear of the bar while it is on screen. */
  useEffect(() => {
    const body = document.body;
    body.classList.toggle("has-call-bar", visible);
    return () => body.classList.remove("has-call-bar");
  }, [visible]);

  return (
    <div
      ref={barRef}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-rule-dark bg-ink/95 backdrop-blur-md transition-transform duration-500 ease-out lg:hidden ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div
        className="flex items-stretch gap-2.5 px-4 py-3"
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <a
          href={client.phoneHref}
          className="flex flex-1 items-center justify-center gap-2.5 rounded-full bg-clay px-5 py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] text-bone"
        >
          <PhoneIcon />
          Call now
        </a>
        <a
          href="#contact"
          className="flex items-center justify-center gap-2 rounded-full border border-bone/30 px-5 py-3.5 text-[13px] font-medium uppercase tracking-[0.1em] text-bone"
        >
          Quote
          <ArrowIcon className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );
}
