/**
 * Real business details for Sefton Roofing & General Building.
 * Everything in this file was supplied by the business owner.
 */
export const site = {
  name: "Sefton Roofing & General Building",
  shortName: "Sefton Roofing",
  phoneDisplay: "+44 7845 609105",
  phoneHref: "tel:+447845609105",
  address: {
    street: "21 Sheldon Dr",
    city: "Macclesfield",
    postcode: "SK11 7GT",
    country: "United Kingdom",
  },
  addressLine: "21 Sheldon Dr, Macclesfield SK11 7GT, United Kingdom",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=21+Sheldon+Dr%2C+Macclesfield+SK11+7GT%2C+United+Kingdom",
  serviceArea: "Macclesfield & surrounding areas",
} as const;

export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Testimonials", href: "#testimonials" },
] as const;
