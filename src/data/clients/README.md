# Adding a client demo

Two steps. No new page component, no template edits.

## 1. Create the config

`src/data/clients/<business-name>.ts`

```ts
import { defineClient } from "./types";

export const acmeRoofing = defineClient({
  slug: "acmeroofing",              // becomes /acmeroofing
  name: "Acme Roofing Ltd",
  shortName: "Acme",                // header lockup + footer wordmark
  tagline: "Roofing Contractor",    // second line of the lockup
  phone: "+44 7000 000000",         // tel: href is derived from this
  website: "https://acmeroofing.co.uk/",
  address: {
    street: "1 Example Road",
    city: "Leeds",
    postcode: "LS1 1AA",
  },
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=...",
});
```

## 2. Register it

In `index.ts`, import it and add it to the `clients` array. Done — the route,
metadata, LocalBusiness schema, hero/about/services/CTA/footer copy and the
palette all follow from that one entry.

## What gets generated

Every line of copy is written from the business name and town: hero eyebrow and
sub-line, about lead, services heading, CTA heading and body, footer blurb, page
title and meta description. Nothing is invented beyond the details you supply —
no years in business, certifications, ratings or review counts.

## Optional fields

| Field          | Default                                                |
| -------------- | ------------------------------------------------------ |
| `serviceArea`  | `"{city} & surrounding areas"`                         |
| `heroVideo`    | `/herobg-scrub.mp4` — see "Hero video" below |
| `accent`       | House clay `#a65c31` / `#c07f52`                       |
| `services`     | The shared eight-service set                           |
| `testimonials` | Placeholders, located in the client's own town         |
| `copy`         | Override any generated line individually               |
| `seo`          | Override the generated title / description             |

`accent` re-skins the whole page — it drives every `clay` utility through CSS
custom properties, so one pair of hex values makes a demo look bespoke.

To override a single line rather than a whole block:

```ts
copy: {
  hero: { headlineLead: "Roofing done right.", headlineAccent: "First time." },
  cta:  { heading: "Storm damage in Leeds?" },
},
```

## Routing

Every client in the `clients` array is served at its own `/{slug}` —
`seftonRoofing` at `/seftonroofing`, `famousRoofing` at `/famousroofing`, and
so on. Unknown slugs 404 (`dynamicParams` is off in `[client]/page.tsx`, so
only registered clients exist).

`/` is separate. It renders `genericDemo` (`generic-demo.ts`) directly from
`src/app/page.tsx` — a generic, non-real showcase with placeholder contact
details (`Roofing`, `+44 123 456789`, `Example Street`), built from the exact
same template. It's what you show someone who's only lightly interested,
before a pitch justifies building them their own config. `genericDemo` is
exported separately from `clients` and never appears in `/{slug}` routing or
`generateStaticParams`, so it can't collide with a real client's slug.

## Testimonials

`src/data/defaults/testimonials.ts` is **placeholder copy, not real reviews**.
Replace it per client via `defineClient({ testimonials: [...] })` before any
demo goes anywhere near the public.

## Hero video

The hero scrubs the video with the scroll position, which means the browser
**seeks** on every frame of scroll. Seek cost is decided entirely by keyframe
spacing: to show frame N the decoder must start at the last keyframe before it
and decode forward. A clip with one keyframe re-decodes from the start on every
seek, which is what makes scrubbing feel broken.

`public/herobg-scrub.mp4` is encoded **all-intra** — every frame is a keyframe,
so any seek is a single decode. `public/herobg.mp4` is the untouched original,
kept as the master.

To prepare a new client's clip (`ffmpeg-static` is a devDependency, so this
works without a system ffmpeg):

```bash
node -e "console.log(require('ffmpeg-static'))"   # path to the binary

ffmpeg -i input.mp4 -an \
  -vf "fps=12,scale=1280:-2" \
  -c:v libx264 -preset slow -crf 28 \
  -g 1 -keyint_min 1 -sc_threshold 0 -bf 0 \
  -pix_fmt yuv420p -profile:v high -movflags +faststart \
  public/theirname-scrub.mp4
```

Then set `heroVideo: "/theirname-scrub.mp4"` on the client config.

- `-g 1 -keyint_min 1 -sc_threshold 0` — every frame a keyframe. The important part.
- `-bf 0` — no B-frames, so nothing depends on frames that come later.
- `fps=12` — the scroll sets the pace, so 12fps scrubs as smoothly as 24 at half the frames.
- `-crf` — raise for a smaller file. 30 was still clean on this footage; 28 leaves margin on skies.
- Keep the clip short. 8–10s is plenty for a hero.
