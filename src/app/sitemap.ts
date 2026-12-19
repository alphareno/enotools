import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { categoryOrder, tools } from "@/lib/tools";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/tools",
    "/categories",
    ...categoryOrder.map((c) => `/category/${c}`),
    ...tools.map((t) => `/tools/${t.slug}`),
  ].map((path) => ({ url: `${SITE_URL}${path}` }));
}
