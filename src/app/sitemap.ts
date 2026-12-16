import type { MetadataRoute } from "next";
import { projects } from "@/data/projects";
import { pageUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [pageUrl(), ...projects.map(pageUrl)].map((url) => ({ url }));
}
