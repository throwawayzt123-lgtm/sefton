import { defineClient } from "./types";

/**
 * Live client. Details supplied by the business owner.
 * Served at "/seftonroofing".
 */
export const seftonRoofing = defineClient({
  slug: "seftonroofing",
  name: "Sefton Roofing & General Building",
  shortName: "Sefton Roofing",
  tagline: "Roofing & General Building",
  phone: "+44 7845 609105",
  address: {
    street: "21 Sheldon Dr",
    city: "Macclesfield",
    postcode: "SK11 7GT",
    country: "United Kingdom",
  },
  serviceArea: "Macclesfield & surrounding areas",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=21+Sheldon+Dr%2C+Macclesfield+SK11+7GT%2C+United+Kingdom",
  copy: {
    hero: {
      eyebrow: "Roofing & General Building — Macclesfield",
    },
  },
});
