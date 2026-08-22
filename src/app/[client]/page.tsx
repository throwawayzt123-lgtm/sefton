import type { Metadata } from "next";
import { notFound } from "next/navigation";
import SiteTemplate from "@/components/SiteTemplate";
import { clients, getClientBySlug } from "@/data/clients";

/** Only the slugs in the registry exist — anything else is a 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return clients.map((client) => ({ client: client.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[client]">): Promise<Metadata> {
  const { client: slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) return {};

  return {
    title: client.seo.title,
    description: client.seo.description,
    openGraph: {
      title: `${client.name} — ${client.address.city}`,
      description: client.seo.description,
      siteName: client.name,
      locale: "en_GB",
      type: "website",
    },
  };
}

export default async function ClientPage({ params }: PageProps<"/[client]">) {
  const { client: slug } = await params;
  const client = getClientBySlug(slug);
  if (!client) notFound();

  return <SiteTemplate client={client} />;
}
