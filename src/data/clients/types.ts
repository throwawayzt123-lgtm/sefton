import { defaultServices, type Service } from "@/data/defaults/services";
import {
  defaultTestimonials,
  type Testimonial,
} from "@/data/defaults/testimonials";

export type { Service, Testimonial };

export type Address = {
  street: string;
  city: string;
  postcode: string;
  country?: string;
};

/** Accent pair used for the clay/copper role in the palette. */
export type Accent = {
  base: string;
  soft: string;
};

export type HeroPhase = {
  /** Small label above the statement. */
  meta: string;
  /** Statement, one entry per line (line breaks only show from `sm` up). */
  lines: string[];
  body?: string;
  cta?: string;
};

export type ClientCopy = {
  hero: {
    eyebrow: string;
    headlineLead: string;
    headlineAccent: string;
    sub: string;
    primaryCta: string;
    phases: HeroPhase[];
  };
  about: {
    heading: string;
    lead: string;
    body: string;
    note: string;
  };
  services: {
    heading: string;
    intro: string;
  };
  process: {
    heading: string;
    intro: string;
    steps: { title: string; body: string }[];
  };
  testimonials: {
    heading: string;
  };
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
  };
  footer: {
    blurb: string;
  };
};

export type ClientConfig = {
  /** Route segment — every client lives at "/{slug}". */
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  website?: string;
  address: Required<Address>;
  addressLine: string;
  mapsUrl: string;
  serviceArea: string;
  heroVideo: string;
  accent: Accent;
  services: Service[];
  testimonials: Testimonial[];
  copy: ClientCopy;
  seo: { title: string; description: string };
};

export type ClientInput = {
  slug: string;
  name: string;
  /** Defaults to `name`. Used for the header lockup and footer wordmark. */
  shortName?: string;
  /** Second line of the header lockup. */
  tagline?: string;
  /** Any readable format — the `tel:` href is derived from it. */
  phone: string;
  website?: string;
  address: Address;
  /** Defaults to "{city} & surrounding areas". */
  serviceArea?: string;
  mapsUrl: string;
  /** Path under /public. Defaults to the shared hero clip. */
  heroVideo?: string;
  accent?: Accent;
  services?: Service[];
  testimonials?: Testimonial[];
  /** Override any generated line; everything omitted is generated. */
  copy?: DeepPartial<ClientCopy>;
  seo?: Partial<{ title: string; description: string }>;
};

type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
] as const;

/** Warm clay/copper — the house accent unless a client overrides it. */
export const defaultAccent: Accent = { base: "#a65c31", soft: "#c07f52" };

/* All-intra encode: every frame is a keyframe, so seeking anywhere in the
   clip is instant. `herobg.mp4` is the untouched original. */
const DEFAULT_HERO_VIDEO = "/herobg-scrub.mp4";

function telHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
}

function mergeCopy(generated: ClientCopy, overrides?: DeepPartial<ClientCopy>) {
  if (!overrides) return generated;
  return {
    hero: { ...generated.hero, ...overrides.hero },
    about: { ...generated.about, ...overrides.about },
    services: { ...generated.services, ...overrides.services },
    process: { ...generated.process, ...overrides.process },
    testimonials: { ...generated.testimonials, ...overrides.testimonials },
    cta: { ...generated.cta, ...overrides.cta },
    footer: { ...generated.footer, ...overrides.footer },
  } as ClientCopy;
}

/**
 * Turns a handful of lead details into a complete site configuration.
 *
 * Everything below is generated from the business name and town, so a new
 * demo needs nothing more than the fields in `ClientInput`. Anything that
 * needs to read differently can be overridden through `copy`.
 */
export function defineClient(input: ClientInput): ClientConfig {
  const {
    slug,
    name,
    shortName = name,
    tagline = "Roofing & General Building",
    phone,
    website,
    address,
    mapsUrl,
    heroVideo = DEFAULT_HERO_VIDEO,
    accent = defaultAccent,
    services = defaultServices,
    testimonials = defaultTestimonials(input.address.city),
    copy,
    seo,
  } = input;

  const country = address.country ?? "United Kingdom";
  const city = address.city;
  const serviceArea = input.serviceArea ?? `${city} & surrounding areas`;
  const addressLine = `${address.street}, ${city} ${address.postcode}, ${country}`;

  const generatedCopy: ClientCopy = {
    hero: {
      eyebrow: `${tagline} — ${city}`,
      headlineLead: "Built Above.",
      headlineAccent: "Built to Last.",
      sub: `Professional roofing and building services for homes across ${city} and the surrounding areas.`,
      primaryCta: "Get a Quote",
      phases: [
        {
          meta: "Our approach",
          lines: ["Reliable workmanship,", "from roofline to finish."],
          body: "Roofing, maintenance, cladding, insulation, guttering and general building work delivered with care.",
        },
        {
          meta: "Built for the weather",
          lines: ["Protection built", "for every season."],
          body: "Practical solutions for the structure, exterior and finish of your property.",
        },
        {
          meta: "Get in touch",
          lines: ["Your property deserves", "dependable workmanship."],
          cta: "Request a Quote",
        },
      ],
    },
    about: {
      heading: "Roofing & building work you can rely on.",
      lead: `${name} is a ${city}-based roofing and general building business, taking on new roofs, repairs and the everyday work that keeps a property sound.`,
      body: `We work on homes, park homes and outbuildings across the local area. The approach is straightforward: the right materials, detailing done properly, and the property left tidy at the end of it. If you are not certain what the work involves, call and we will come and take a look.`,
      note: "Serving local homes & properties",
    },
    services: {
      heading: `Roofing & general building services in ${city}.`,
      intro: `Eight core services covering the roof, the roofline, the exterior and the finish — for houses, park homes and outbuildings.`,
    },
    process: {
      heading: "Getting the work done is straightforward.",
      intro: `Three steps from your first call to a finished job.`,
      steps: [
        {
          title: "Call or message",
          body: `Tell us what is happening with the property and where you are in ${city}.`,
        },
        {
          title: "Site visit & quote",
          body: "We come out, look at the work properly and price it for you.",
        },
        {
          title: "Work carried out",
          body: "The job is booked in, completed, and the property left tidy.",
        },
      ],
    },
    testimonials: {
      heading: "In our customers’ words.",
    },
    cta: {
      eyebrow: "Get in touch",
      heading: `Need roofing or building work in ${city}?`,
      body: `Speak with ${name} about your property and the work you need.`,
    },
    footer: {
      blurb: `Roofing, roofline and general building work for homes and properties in ${city} and the surrounding areas.`,
    },
  };

  return {
    slug,
    name,
    shortName,
    tagline,
    phoneDisplay: phone,
    phoneHref: telHref(phone),
    website,
    address: { ...address, country },
    addressLine,
    mapsUrl,
    serviceArea,
    heroVideo,
    accent,
    services,
    testimonials,
    copy: mergeCopy(generatedCopy, copy),
    seo: {
      title:
        seo?.title ??
        `${name} | Roofing Contractor in ${city}`,
      description:
        seo?.description ??
        `Roofing contractor and general builder in ${city}. New roof installation, roof maintenance, cladding, insulation, UPVC fascias, soffits and guttering, jack and chassis work, and interior and exterior painting.`,
    },
  };
}
