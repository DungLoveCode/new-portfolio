import type { Metadata } from "next";
import { StructuredData } from "@/components/features/StructuredData";
import { Reveals } from "@/components/motion/Reveals";
import { About } from "@/components/sections/About";
import { Beyond } from "@/components/sections/Beyond";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Experience } from "@/components/sections/Experience";
import { Exploring } from "@/components/sections/Exploring";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata();

export default function Home() {
  return (
    <>
      <StructuredData />
      <Reveals />
      <Hero />
      <Projects />
      <div className="bio band">
        <About />
      </div>
      <div className="frame chapter desk" id="skills" tabIndex={-1}>
        <Skills />
        <Exploring />
      </div>
      <div id="studies" tabIndex={-1} className="chapter campus band">
        <div className="frame">
          <Education />
          <Experience />
        </div>
      </div>
      <Beyond />
      <Contact />
    </>
  );
}
