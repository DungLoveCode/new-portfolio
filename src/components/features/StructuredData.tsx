import { site } from "@/config/site";
import { type Project, pageUrl } from "@/lib/seo";

const author = { "@id": `${site.url}/#person` };
const website = { "@id": `${site.url}/#website` };

export function StructuredData({ project }: { project?: Project }) {
  const url = pageUrl(project);
  const person = {
    ...author,
    "@type": "Person",
    name: site.name,
    url: pageUrl(),
    description: site.description,
    sameAs: [site.github, site.facebook],
    knowsAbout: ["Web development", "Computer science", "AI agents"],
    alumniOf: { "@type": "EducationalOrganization", name: "Hexagon" },
  };
  const work = project && {
    "@id": `${url}#project`,
    name: project.title,
    description: project.description,
    image: new URL(project.screenshot, site.url).href,
    author,
    ...(project.slug === "dungship"
      ? {
          "@type": "SoftwareSourceCode",
          codeRepository: project.url,
          programmingLanguage: "Python",
        }
      : { "@type": "CreativeWork", url: project.url }),
  };
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        ...website,
        "@type": "WebSite",
        url: pageUrl(),
        name: site.name,
        publisher: author,
      },
      {
        "@type": project ? "WebPage" : "ProfilePage",
        url,
        name: project?.title ?? site.name,
        description: project?.description ?? site.description,
        isPartOf: website,
        mainEntity: work ?? author,
      },
    ],
  };
  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, "\\u003c")}
    </script>
  );
}
