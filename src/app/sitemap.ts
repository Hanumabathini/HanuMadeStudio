import type { MetadataRoute } from "next";
import { EDITIONS } from "@/lib/catalogue";

export const dynamic = "force-static";

const SITE = "https://hanumadestudio.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE}/`, priority: 1 },
    { url: `${SITE}/shop/`, priority: 0.9 },
    { url: `${SITE}/family-legacy/`, priority: 0.9 },
    ...EDITIONS.map((e) => ({ url: `${SITE}/editions/${e.id}/`, priority: 0.6 })),
  ];
}
