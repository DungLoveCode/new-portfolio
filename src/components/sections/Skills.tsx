"use client";

import { ArrowUpRight } from "lucide-react";

import { useState } from "react";
import { skills } from "@/data/profile";
import { projects } from "@/data/projects";

type Tool = (typeof skills)[number]["tools"][number];

export function Skills() {
  const [selected, select] = useState<Tool>(skills[0].tools[0]);
  const [name, , note, slug] = selected;
  const project = projects.find((item) => item.slug === slug);
  return (
    <section aria-labelledby="tools">
      <h2 className="section-title" id="tools">
        At my desk
      </h2>
      <fieldset>
        <legend className="text-muted-foreground mb-4">
          Select a tool to see where I’ve used it.
        </legend>
        {skills.map(({ label, tools }) => (
          <div key={label} className="tool-row border-t py-3">
            <h3 className="text-sm font-medium text-muted-foreground">
              {label}
            </h3>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {tools.map((tool) => {
                const [title, Icon] = tool;
                return (
                  <label key={title} className="tool">
                    <input
                      className="sr-only"
                      type="radio"
                      name="technology"
                      value={title}
                      checked={title === name}
                      onChange={() => select(tool)}
                      aria-controls="tool-note"
                    />
                    <Icon aria-hidden className="size-4" />
                    {title}
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </fieldset>
      <div
        id="tool-note"
        aria-live="polite"
        aria-atomic="true"
        className="mt-3 min-h-32"
      >
        <div
          key={name}
          className="motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
        >
          <p className="border-l-2 border-primary pl-4 font-heading text-2xl leading-tight tracking-tight">
            <strong className="text-primary">{name}. </strong>
            {note}
          </p>
          {project && (
            <a
              className="text-link ml-4 gap-1 text-primary"
              href={`#${project.slug}`}
            >
              {project.title}
              <ArrowUpRight aria-hidden size={16} />
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
