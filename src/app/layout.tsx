import type { Metadata, Viewport } from "next";
import { Gelasio, Space_Grotesk } from "next/font/google";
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
  title: {
    // Each route sets its own; this only shows if one ever forgets to.
    default: "Roofing & General Building",
    template: "%s",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#14110e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${spaceGrotesk.variable} ${gelasio.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
