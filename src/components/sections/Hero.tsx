import { SocialLinks } from "@/components/layout/SocialLinks";
import { HeroPlane } from "@/components/three/HeroPlane";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export function Hero() {
  const split = site.name.lastIndexOf(" ");
  return (
    <section className="cover hero" aria-labelledby="name">
      <div className="frame relative">
        <div className="cover-layout">
          <h1 id="name" className="display-name">
            {site.name.slice(0, split)}{" "}
            <span className="block font-heading font-normal italic">
              {site.name.slice(split + 1)}
            </span>
          </h1>
          <HeroPlane />
          <div className="intro">
            <p>
              I’m a student developer from Vietnam. I build websites and I’m
              learning how AI agents work with code.
            </p>
            <div className="mt-7 flex items-center gap-7 text-base">
              <Button asChild variant="paper" size="lg">
                <a href="#projects">See my work</a>
              </Button>
              <a className="text-link" href="#contact">
                Say hello
              </a>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-current/30 py-4 text-sm md:text-base">
          <span>{site.location}</span>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
