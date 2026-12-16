import Image from "next/image";
export function About() {
  return (
    <section id="about" tabIndex={-1} className="frame chapter story">
      <div data-reveal="" className="story-lead">
        <h2 className="mb-5 font-medium text-primary">About me</h2>
        <p className="editorial">
          I wrote my first <em>Python</em> programs in secondary school.
        </p>
      </div>
      <figure data-reveal="photo" className="story-photo">
        <Image
          src="/images/profile/dung.jpg"
          width={460}
          height={460}
          sizes="(min-width:768px) 31vw,70vw"
          className="portrait w-full"
          alt="Dung in his school jacket taking part in a practical activity."
        />
      </figure>
      <div>
        <p className="prose-line">
          Watching Fireship got me curious about how a programming tutorial gets
          published. I built{" "}
          <a
            href="#dungship"
            className="underline underline-offset-4 text-primary"
          >
            DungShip
          </a>{" "}
          in Django so I could try writing a lesson in Markdown and see it
          appear on a website.
        </p>
        <p className="prose-line mt-4">
          I picked up JavaScript and TypeScript along the way. I’ve used them to
          make a timer for my study sessions and a website for a dental clinic
          in Con Cuông.
        </p>
        <p className="prose-line mt-4">
          I finished my A Levels in November 2026. I’m planning to apply to
          universities around the world to study computer science.
        </p>
        <Image
          className="mt-5 dark:hidden"
          src="/branding/symbol-cobalt.svg"
          alt=""
          width={56}
          height={56}
        />
        <Image
          className="mt-5 hidden dark:block"
          src="/branding/symbol-white.svg"
          alt=""
          width={56}
          height={56}
        />
      </div>
    </section>
  );
}
