export type ServiceLayout = "wide" | "standard";

export type Service = {
  id: string;
  title: string;
  summary: string;
  layout: ServiceLayout;
  image: string;
  alt: string;
};

/**
 * Default roofing / general-building service set, shared by every demo.
 * A client can pass its own list through `defineClient({ services })`.
 *
 * `layout` drives the card grid (3 columns from `lg`): `wide` spans 2 columns
 * with a landscape crop, `standard` takes 1 with a 4:3 crop. The sequence
 * below alternates wide/standard in pairs, which is what tiles a 3-column
 * grid with zero gaps (2 + 1 = a full row) — keep new entries in that same
 * wide/standard/wide/standard rhythm if the count stays even.
 *
 * Imagery is from Unsplash (free to use, no attribution required). Swap any
 * `image` for a photo of your own work when you have one — keep the landscape
 * crop for `wide` and the 4:3 crop for `standard`.
 */
export const defaultServices: Service[] = [
  {
    id: "new-roof-installation",
    title: "New Roof Installation",
    summary:
      "Complete new roofs for homes, extensions and outbuildings — stripping the old covering, then felt, battens, tiles or slates, with all the flashing and leadwork that goes with them.",
    layout: "wide",
    image:
      "https://images.unsplash.com/photo-1635424709961-f3a150459ad4?auto=format&fit=crop&w=1600&q=70",
    alt: "Roofers fitting a new covering on a pitched roof",
  },
  {
    id: "roof-maintenance",
    title: "Roof Maintenance",
    summary:
      "Repairs, re-pointing and replacement tiles or slates to keep an existing roof watertight and in good order.",
    layout: "standard",
    image:
      "https://images.unsplash.com/photo-1635424824849-1b09bdcc55b1?auto=format&fit=crop&w=1200&q=70",
    alt: "Roofer carrying out repair work on a house roof",
  },
  {
    id: "cladding",
    title: "Cladding Services",
    summary:
      "Exterior cladding supplied and fitted to walls, gables and outbuildings for a clean, weather-resistant finish.",
    layout: "wide",
    image:
      "https://images.unsplash.com/photo-1781572316870-1ee918eabca2?auto=format&fit=crop&w=1200&q=70",
    alt: "Timber-clad gable end beneath a tiled roof",
  },
  {
    id: "brick-stone-cladding",
    title: "Brick & Stone Cladding Effects",
    summary:
      "Brick and stone effect finishes applied to exterior walls where you want the character of masonry without rebuilding it.",
    layout: "standard",
    image:
      "https://images.unsplash.com/photo-1546709843-e35cf3d3002d?auto=format&fit=crop&w=1200&q=70",
    alt: "Coursed stone and brick wall detail",
  },
  {
    id: "insulation",
    title: "Insulation Services",
    summary:
      "Loft, roof and wall insulation fitted to help the property hold its heat and stay comfortable through the year.",
    layout: "wide",
    image:
      "https://images.unsplash.com/photo-1607400201889-565b1ee75f8e?auto=format&fit=crop&w=1200&q=70",
    alt: "Insulation being fitted between wall studwork",
  },
  {
    id: "jack-chassis",
    title: "Jack & Chassis Services",
    summary:
      "Jacking, levelling and chassis work for park homes, static caravans and lodges, including support and base adjustments.",
    layout: "standard",
    image:
      "https://images.unsplash.com/photo-1750698242388-51627cb26a4c?auto=format&fit=crop&w=1600&q=70",
    alt: "Row of park homes on a residential site",
  },
  {
    id: "upvc-roofline",
    title: "UPVC Fascia, Soffits & Guttering",
    summary:
      "Replacement roofline in UPVC — fascias, soffits, bargeboards, gutters and downpipes — installed to carry water clear of the building.",
    layout: "wide",
    image:
      "https://images.unsplash.com/photo-1677945451878-de79f98149c9?auto=format&fit=crop&w=1600&q=70",
    alt: "Close-up of guttering running along a roof edge",
  },
  {
    id: "painting",
    title: "Interior & Exterior Painting",
    summary:
      "Preparation and painting inside and out — walls and ceilings through to render, woodwork and exterior detail.",
    layout: "standard",
    image:
      "https://images.unsplash.com/photo-1693985120993-e9b203ce7631?auto=format&fit=crop&w=1600&q=70",
    alt: "Painting a wall with a roller",
  },
];
