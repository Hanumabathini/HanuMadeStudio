import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES, EDITIONS } from "@/lib/catalogue";
import { EditionView } from "@/components/shop/EditionView";

export const dynamicParams = false;

export function generateStaticParams() {
  return EDITIONS.map((e) => ({ id: e.id }));
}

export async function generateMetadata(props: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await props.params;
  const ed = EDITIONS.find((e) => e.id === id);
  if (!ed) return {};
  return {
    title: `${ed.title} — HanuMade Studio`,
    description: `${ed.subtitle}. From the ${CATEGORIES[ed.category]} shelf.`,
    alternates: { canonical: `/editions/${ed.id}/` },
    openGraph: { title: `${ed.title} — HanuMade Studio`, url: `/editions/${ed.id}/` },
  };
}

export default async function EditionPage(props: { params: Promise<{ id: string }> }) {
  const { id } = await props.params;
  if (!EDITIONS.some((e) => e.id === id)) notFound();
  return <EditionView key={id} id={id} />;
}
