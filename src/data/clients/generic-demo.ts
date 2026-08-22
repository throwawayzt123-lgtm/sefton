import { defineClient } from "./types";

/**
 * Generic showcase — served at "/".
 *
 * Not a real business. This is what a prospective client sees first, before
 * they've committed to a pitch: the same template, the same services, with
 * placeholder contact details so nothing here is mistaken for a genuine
 * company. Every real client gets its own "/{slug}" built from this exact
 * template — see README.md.
 */
export const genericDemo = defineClient({
  slug: "demo",
  name: "Roofing",
  shortName: "Roofing",
  tagline: "Roofing & General Building",
  phone: "+44 123 456789",
  address: {
    street: "Example Street",
    city: "Your Town",
    postcode: "AA1 1AA",
    country: "United Kingdom",
  },
  serviceArea: "Your town & surrounding areas",
  // No real pin for a placeholder address — points at a UK-wide search
  // instead of a fabricated location.
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=United+Kingdom",
  copy: {
    hero: {
      eyebrow: "Roofing & General Building — Website Demo",
    },
    about: {
      note: "A template for local roofing & building businesses",
    },
  },
  seo: {
    title: "Roofing & General Building | Website Demo",
    description:
      "A demo website template for UK roofing and general building businesses — new roof installation, maintenance, cladding, insulation, guttering and more.",
  },
});
