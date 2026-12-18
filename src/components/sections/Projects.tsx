import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { MarkdownDemo, TimerDemo } from "@/components/features/DeskDemos";
import { ProjectExample } from "@/components/features/ProjectExample";
import { StudyNotes } from "@/components/features/StudyNotes";
import { projects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" tabIndex={-1} className="frame chapter">
      <noscript>
        <style>
          {".editor,.pond,.project details button { display:none }"}
        </style>
      </noscript>
      <h2 className="headline">Selected work</h2>
      {projects.map((project) => (
        <article
          key={project.slug}
          id={project.slug}
          tabIndex={-1}
          className="project"
        >
          <div className="feature">
            <div className="project-copy">
              <p className="category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="prose-line">{project.description}</p>
              <p className="mt-4 mb-5 font-semibold text-muted-foreground">
                {project.stack.join(" · ")}
              </p>
              <div className="project-links">
                <a className="text-link" href={project.url}>
                  {project.action}
                  <ArrowUpRight size={19} aria-hidden />
                </a>
                <StudyNotes title={project.question}>
                  <div className="notes">
                    {project.notes.map(([title, detail]) => (
                      <section key={title}>
                        <h4>{title}</h4>
                        <p>{detail}</p>
                      </section>
                    ))}
                    <ProjectExample slug={project.slug} />
                  </div>
                </StudyNotes>
              </div>
            </div>
            <div className="demo">
              {project.slug === "thu-dental" ? (
                <a
                  className="clinic"
                  href={project.url}
                  aria-label="Open Thu Dental Clinic"
                >
                  <Image
                    src={project.screenshot}
                    alt={project.alt}
                    width={1440}
                    height={900}
                    sizes="(max-width:767px) 80vw, 550px"
                  />
                  <Image
                    src="/images/projects/thu-mobile-watercolour.png"
                    alt="Mobile view"
                    width={780}
                    height={1688}
                    sizes="150px"
                  />
                </a>
              ) : project.slug === "dungship" ? (
                <MarkdownDemo />
              ) : (
                <TimerDemo />
              )}
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
