"use client";

import { useRef } from "react";
import type { ClientConfig } from "@/data/clients";
import { useReveal } from "@/lib/reveal";
import { Container } from "./ui";

/**
 * Credibility band, straight off the back of the hero.
 *
 * Only facts the business supplied — location, coverage, what they do and how
 * to reach them. Nothing here is a claim about experience or accreditation.
 */
export default function TrustStrip({ client }: { client: ClientConfig }) {
  const rootRef = useRef<HTMLElement>(null);

  const facts = [
    { label: "Based in", value: client.address.city, href: client.mapsUrl },
    { label: "Covering", value: client.serviceArea },
    { label: "What we do", value: client.tagline },
    {
      label: "Call direct",
      value: client.phoneDisplay,
      href: client.phoneHref,
      emphasis: true,
    },
  ];

  useReveal(rootRef, (kit) => {
    kit.up("[data-trust-item]", {
      trigger: rootRef.current,
      start: "top 92%",
      y: 20,
      stagger: 0.09,
    });
  });

  return (
    <section
      ref={rootRef}
      aria-label="At a glance"
      className="relative border-b border-rule-dark bg-ink-soft"
    >
      <Container>
        <dl className="grid grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              data-trust-item
              className={[
                "border-rule-dark py-7 sm:py-9",
                // 2-up on mobile, 4-up from lg: draw only the inner edges.
                i % 2 === 1 ? "border-l pl-6 sm:pl-8" : "pr-6 sm:pr-8",
                i < 2 ? "border-b lg:border-b-0" : "",
                "lg:border-b-0 lg:pl-8 lg:pr-8",
                i > 0 ? "lg:border-l" : "lg:border-l-0 lg:pl-0",
                i === facts.length - 1 ? "lg:pr-0" : "",
              ].join(" ")}
            >
              <dt className="font-label text-[9px] uppercase tracking-[0.26em] text-ash-light sm:text-[10px]">
                {fact.label}
              </dt>
              <dd
                className={`mt-2.5 font-display leading-tight tracking-[-0.015em] ${
                  fact.emphasis
                    ? "text-lg text-clay-soft sm:text-xl"
                    : "text-lg text-bone sm:text-xl"
                }`}
              >
                {fact.href ? (
                  <a
                    href={fact.href}
                    {...(fact.href.startsWith("http")
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="transition-colors duration-300 hover:text-clay-soft"
                  >
                    {fact.value}
                  </a>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
