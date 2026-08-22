import type { CSSProperties } from "react";
import type { ClientConfig } from "@/data/clients";
import AboutSection from "./AboutSection";
import CtaSection from "./CtaSection";
import HeroScrollVideo from "./HeroScrollVideo";
import MobileCallBar from "./MobileCallBar";
import ProcessSection from "./ProcessSection";
import ServicesSection from "./ServicesSection";
import SiteFooter from "./SiteFooter";
import SiteHeader from "./SiteHeader";
import TestimonialsSection from "./TestimonialsSection";
import TrustStrip from "./TrustStrip";

/**
 * Only the details supplied by the business are described here — no ratings,
 * opening hours, certifications or other unverified properties.
 */
function localBusinessJsonLd(client: ClientConfig) {
  return {
    "@context": "https://schema.org",
    "@type": "RoofingContractor",
    name: client.name,
    telephone: client.phoneDisplay,
    ...(client.website ? { url: client.website } : {}),
    address: {
      "@type": "PostalAddress",
      streetAddress: client.address.street,
      addressLocality: client.address.city,
      postalCode: client.address.postcode,
      addressCountry: "GB",
    },
    areaServed: { "@type": "Place", name: client.serviceArea },
  };
}

/**
 * The whole single-page site, rendered for one client.
 *
 * Every route hands this the same shape, so a new demo needs no markup —
 * see `src/data/clients/` for how a configuration is defined.
 */
export default function SiteTemplate({ client }: { client: ClientConfig }) {
  // Overriding the accent tokens here re-skins the page: every `clay`
  // utility resolves through these custom properties.
  const accent = {
    "--clay": client.accent.base,
    "--clay-soft": client.accent.soft,
  } as CSSProperties;

  return (
    <div style={accent} className="flex min-h-full flex-1 flex-col">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:text-bone"
      >
        Skip to content
      </a>

      <SiteHeader client={client} />

      <main className="flex-1">
        <HeroScrollVideo client={client} />
        <TrustStrip client={client} />
        <AboutSection client={client} />
        <ServicesSection client={client} />
        <ProcessSection client={client} />
        <TestimonialsSection client={client} />
        <CtaSection client={client} />
      </main>

      <SiteFooter client={client} />
      <MobileCallBar client={client} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(localBusinessJsonLd(client)),
        }}
      />
    </div>
  );
}
