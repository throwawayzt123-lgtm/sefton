import type { Metadata } from "next";
import SiteTemplate from "@/components/SiteTemplate";
import { genericDemo } from "@/data/clients";

export const metadata: Metadata = {
  title: genericDemo.seo.title,
  description: genericDemo.seo.description,
  openGraph: {
    title: genericDemo.seo.title,
    description: genericDemo.seo.description,
    siteName: genericDemo.name,
    locale: "en_GB",
    type: "website",
  },
};

export default function Home() {
  return <SiteTemplate client={genericDemo} />;
}
