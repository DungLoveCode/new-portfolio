import type { Metadata } from "next";
import { site } from "@/config/site";

export function pageMetadata(): Metadata {
  const title = `${site.name} | Student & Web Developer`;
  const { description, url } = site;
  const images = [
    {
      url: `${site.url}/og/home.png`,
      type: "image/png",
      width: 1200,
      height: 630,
      alt: `${site.name}, student and web developer, beside an orange tabby at a laptop overlooking the hills.`,
    },
  ];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
