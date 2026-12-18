import { site } from "@/config/site";
import { projects } from "@/data/projects";

const author = { "@id": `${site.url}/#person` };
const website = { "@id": `${site.url}/#website` };

export function StructuredData() {
  const url = new URL("/", site.url).href;
  const person = {
    ...author,
    "@type": "Person",
    name: site.name,
    url,
    description: site.description,
    sameAs: [site.github, site.facebook],
    knowsAbout: ["Web development", "Computer science", "AI agents"],
    alumniOf: { "@type": "EducationalOrganization", name: "Hexagon" },
  };
  const work = projects.map((project) => ({
    "@id": `${url}#${project.slug}`,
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
  }));
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      person,
      {
        ...website,
        "@type": "WebSite",
        url,
        name: site.name,
        publisher: author,
      },
      {
        "@type": "ProfilePage",
        url,
        name: site.name,
        description: site.description,
        isPartOf: website,
        mainEntity: author,
        mentions: work,
      },
    ],
  };
  return (
    <script type="application/ld+json">
      {JSON.stringify(data).replace(/</g, "\\u003c")}
    </script>
  );
}
