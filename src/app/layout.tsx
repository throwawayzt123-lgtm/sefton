import type { Metadata, Viewport } from "next";
import { Gelasio, Space_Grotesk } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

/* Body, UI and label type: modern variable grotesk (300-700). */
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

/* Display type: variable serif (400-700), with italic for accents. */
const gelasio = Gelasio({
  variable: "--font-gelasio",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Sefton Roofing & General Building | Roofing Contractor in Macclesfield",
  description:
    "Roofing contractor and general builder in Macclesfield. New roof installation, roof maintenance, cladding, insulation, UPVC fascias, soffits and guttering, jack and chassis work, and interior and exterior painting.",
  applicationName: site.name,
  authors: [{ name: site.name }],
  openGraph: {
    title: "Sefton Roofing & General Building — Macclesfield",
    description:
      "New roofs, roof maintenance, cladding, insulation, roofline and general building work across Macclesfield and surrounding areas.",
    siteName: site.name,
    locale: "en_GB",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14110e",
};

/**
 * Only the details supplied by the business are described here — no ratings,
 * opening hours, certifications or other unverified properties.
 */
const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "RoofingContractor",
  name: site.name,
  telephone: site.phoneDisplay,
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    postalCode: site.address.postcode,
    addressCountry: "GB",
  },
  areaServed: { "@type": "Place", name: site.serviceArea },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${spaceGrotesk.variable} ${gelasio.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(localBusinessJsonLd),
          }}
        />
      </body>
    </html>
  );
}
