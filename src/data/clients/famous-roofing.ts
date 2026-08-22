import { defineClient } from "./types";

/**
 * Demo pitch. Details taken from the lead record — nothing invented.
 * Served at "/famousroofing".
 */
export const famousRoofing = defineClient({
  slug: "famousroofing",
  name: "Famous Roofing",
  shortName: "Famous",
  tagline: "Roofing Contractor",
  phone: "+44 7591 419527",
  website: "http://famousroofing.co.uk/",
  address: {
    street: "7 Farmgate Ave",
    city: "Coventry",
    postcode: "CV2 2SA",
    country: "United Kingdom",
  },
  serviceArea: "Coventry & surrounding areas",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Famous%20Roofing&query_place_id=ChIJ8UXtU9JPd0gRdmonKOXG-w4",
  // Slate blue instead of the house clay, so the pitch reads as bespoke.
  accent: { base: "#2f6076", soft: "#5a8ea3" },
});
