export type Testimonial = {
  id: string;
  quote: string;
  name: string;
  location: string;
  job: string;
};

/**
 * ⚠️ PLACEHOLDER CONTENT — NOT REAL CUSTOMER REVIEWS.
 *
 * No testimonials were supplied, so nothing here is presented as a genuine
 * review. Replace each `quote`, `name`, `location` and `job` with real,
 * permission-granted customer feedback before the site goes live. The layout
 * is built for 2–4 entries and adapts to whatever you leave in this array.
 */
export const testimonials: Testimonial[] = [
  {
    id: "placeholder-1",
    quote:
      "Add a customer's own words here — a couple of sentences about the work that was carried out, how the job was handled and how the finished result turned out.",
    name: "Customer name",
    location: "Macclesfield",
    job: "New roof installation",
  },
  {
    id: "placeholder-2",
    quote:
      "This space is reserved for a second piece of genuine customer feedback. Keep it short and specific — what needed doing, and what it was like having the work done.",
    name: "Customer name",
    location: "Macclesfield",
    job: "Fascias, soffits & guttering",
  },
  {
    id: "placeholder-3",
    quote:
      "A third customer comment belongs here. A sentence on the work itself and a sentence on the finish tends to read best.",
    name: "Customer name",
    location: "Cheshire East",
    job: "Roof maintenance",
  },
];
