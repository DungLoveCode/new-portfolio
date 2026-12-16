import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="work"
      tabIndex={-1}
      className="work chapter"
    >
      <div className="frame">
        <h2 data-reveal="" id="work" className="headline">
          Selected <em>work</em>
        </h2>
        <div className="showcase">
          {projects.map((project, index) => {
            const route = `/projects/${project.slug}`;
            const ship = project.slug === "dungship";
            return (
              <article
                key={project.slug}
                id={project.slug}
                tabIndex={-1}
                className="piece"
              >
                <Link
                  data-reveal="photo"
                  href={route}
                  className={`proof ${project.slug}`}
                >
                  <span className="sr-only">Read about {project.title}. </span>
                  <Image
                    src={project.screenshot}
                    alt={
                      ship
                        ? "DungShip’s featured video beside the site introduction."
                        : project.alt
                    }
                    width={ship ? 3096 : 1440}
                    height={ship ? 1758 : 900}
                    sizes={
                      index === 0
                        ? "(min-width:1700px) 960px,(min-width:1024px) 55vw,87vw"
                        : "(min-width:1700px) 700px,(min-width:1024px) 41vw,87vw"
                    }
                  />
                  {project.slug === "thu-dental" && (
                    <Image
                      src="/images/projects/thu-mobile-watercolour.png"
                      alt="Clinic homepage on a phone"
                      width={780}
                      height={1688}
                      sizes="(min-width:1700px) 220px,(min-width:1024px) 13vw,21vw"
                    />
                  )}
                  {ship && (
                    <span className="snippet">
                      <span className="font-mono">
                        <span className="sr-only">Markdown example </span>
                        <b>##</b> Hello, Django
                      </span>
                      <ArrowRight aria-hidden className="size-4" />
                      <strong>Hello, Django</strong>
                    </span>
                  )}
                </Link>
                <div data-reveal="">
                  <p className="mb-4 font-mono text-[0.95rem] text-muted-foreground">
                    0{index + 1} &nbsp; / &nbsp; {project.category}
                  </p>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="prose-line my-5">{project.description}</p>
                  <p className="mb-6 text-[0.95rem] text-muted-foreground">
                    {project.stack.join(" · ")}
                  </p>
                  <div className="flex flex-wrap gap-x-6 font-medium">
                    <Link className="text-link gap-2 text-primary" href={route}>
                      Case study
                      <span className="sr-only"> for {project.title}</span>
                      <ArrowRight size={18} aria-hidden />
                    </Link>
                    <a className="text-link gap-1" href={project.url}>
                      {project.action}
                      <ArrowUpRight size={17} aria-hidden />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
