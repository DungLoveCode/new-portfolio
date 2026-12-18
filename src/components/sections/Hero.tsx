import { ArrowDownRight, MapPin } from "lucide-react";
import Image from "next/image";

import { site } from "@/config/site";

export function Hero() {
  return (
    <section className="hero dots" aria-labelledby="name">
      <div className="frame opener">
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-x-5 gap-y-2 md:mb-6">
            <a className="location align-middle" href="#about">
              <Image
                src="/images/profile/dung.jpg"
                alt=""
                width={52}
                height={52}
              />

              <span className="underline underline-offset-4">About me</span>
            </a>
            <span className="inline-flex items-center gap-1.5 align-middle text-sm text-muted-foreground">
              <MapPin size={16} aria-hidden />
              {site.location}
            </span>
          </div>
          <h1 id="name">
            Luong Tuan{" "}
            <span>
              Dung
              <svg
                viewBox="0 0 64 60"
                aria-hidden="true"
                fill="none"
                stroke="currentColor"
                strokeWidth="6"
                strokeLinecap="round"
              >
                <path d="M6 32 15 5M22 40 48 17M31 55 60 49" />
              </svg>
            </span>
          </h1>
          <p className="intro">
            I’m a student developer from Nghệ An, Vietnam. I built a study
            timer, a publishing platform and a website for a local dental
            clinic. Lately, I’ve been exploring how AI agents read and write
            code.
          </p>
          <div className="flex items-center flex-wrap gap-x-7 gap-y-3">
            <a href="#projects" className="action">
              See my work <ArrowDownRight aria-hidden />
            </a>
            <a href="#contact" className="text-link">
              Say hello
            </a>
          </div>
        </div>
        <figure className="scene">
          {(["day", "night"] as const).map((time) => (
            <Image
              key={time}
              className={time === "day" ? "dark:hidden" : "hidden dark:block"}
              src={`/images/profile/cat-${time}.webp`}
              alt="An orange tabby sits with its paws on a laptop, my green school jacket draped over the chair."
              width={966}
              height={805}
              fetchPriority="high"
              sizes="(max-width:767px) 90vw, (max-width:1400px) 44vw, 606px"
            />
          ))}
        </figure>
      </div>
    </section>
  );
}
