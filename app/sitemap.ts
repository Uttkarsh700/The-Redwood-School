import type { MetadataRoute } from "next";
import { absolute, pages } from "@/lib/seo";
import { legalDetails } from "@/lib/data/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map(page => ({
    url: absolute(page.path),
    lastModified: page.path === "/policies" ? legalDetails.updated?.iso : page.modified ?? page.published,
  }));
}
