import type { Metadata } from "next";
import { site } from "@/config/site";
import type { projects } from "@/data/projects";

export type Project = (typeof projects)[number];

export function pageUrl(project?: Project) {
  return new URL(project ? `/projects/${project.slug}` : "/", site.url).href;
}

export function pageMetadata(project?: Project): Metadata {
  const title = project?.title ?? `${site.name} | Student & Developer`;
  const description = project?.description ?? site.description;
  const url = pageUrl(project);
  const images = [
    {
      url: `${site.url}/og/${project?.slug ?? "home"}.png`,
      type: "image/png",
      width: 1200,
      height: 630,
      alt: project
        ? `${project.title} by ${site.name}. ${project.alt}`
        : `${site.name}, student and developer, beside a white paper plane on cobalt blue.`,
    },
  ];
  return {
    title: project ? title : { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      type: project ? "article" : "website",
      siteName: site.name,
      title,
      description,
      url,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
