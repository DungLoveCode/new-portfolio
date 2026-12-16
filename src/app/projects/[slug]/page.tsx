import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectExample } from "@/components/features/ProjectExample";
import { StructuredData } from "@/components/features/StructuredData";
import { Reveals } from "@/components/motion/Reveals";
import { Button } from "@/components/ui/button";
import { projects } from "@/data/projects";
import { pageMetadata } from "@/lib/seo";

type ProjectPage = PageProps<"/projects/[slug]">;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

async function getProject(params: ProjectPage["params"]) {
  const { slug } = await params;
  return projects.find((item) => item.slug === slug) ?? notFound();
}

export async function generateMetadata({
  params,
}: ProjectPage): Promise<Metadata> {
  return pageMetadata(await getProject(params));
}

export default async function CaseStudy({ params }: ProjectPage) {
  const project = await getProject(params);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <article className="case-study">
      <StructuredData project={project} />
      <Reveals />
      <div className="frame py-12 md:py-20">
        <Link href={`/#${project.slug}`} className="text-link">
          All projects
        </Link>
        <div className="mt-12 grid items-end gap-8 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <p className="mb-6 font-mono text-sm text-primary">
              {project.category}
            </p>
            <h1 className="headline">{project.title}</h1>
          </div>
          <div>
            <p className="prose-line">{project.description}</p>
            <Button asChild className="mt-6">
              <a href={project.url}>{project.action}</a>
            </Button>
          </div>
        </div>
        <Image
          src={project.screenshot}
          alt={project.alt}
          width={project.slug === "dungship" ? 3096 : 1440}
          height={project.slug === "dungship" ? 1758 : 900}
          className="mt-12 w-full border"
          sizes="(min-width:1700px) 1480px,87vw"
          loading="eager"
        />
        <div className="my-12 flex flex-wrap gap-x-6 gap-y-2 font-mono text-sm text-primary">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <div className="grid gap-10">
          {project.notes.map(([title, detail], index) => (
            <section
              data-reveal=""
              key={title}
              className="grid gap-2 border-t pt-8 md:grid-cols-[1fr_1.5fr] md:gap-12"
            >
              <h2 className="font-heading italic text-primary text-4xl tracking-tight">
                {title}
              </h2>
              <div>
                <p className="prose-line">{detail}</p>
                {index === 1 && <ProjectExample slug={project.slug} />}
              </div>
            </section>
          ))}
        </div>
      </div>
      <div className="cover">
        <div className="frame py-16">
          <p>Next project</p>
          <Link
            className="section-title mt-4 inline-block hover:underline"
            href={`/projects/${next.slug}`}
          >
            {next.title}
          </Link>
        </div>
      </div>
    </article>
  );
}
