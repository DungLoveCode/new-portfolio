import Image from "next/image";
export function About() {
  return (
    <section id="about" tabIndex={-1} className="frame chapter story">
      <div data-reveal="" className="story-lead">
        <h2 className="headline mb-5">About me</h2>
        <p className="editorial">
          I wrote my first <strong>Python</strong> programs in secondary school.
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
        <figcaption className="pt-3 text-center italic">
          Recognise the jacket on the cat’s chair?
        </figcaption>
      </figure>
      <div>
        <p className="prose-line">
          Watching Fireship, I kept wondering how a tutorial got from someone’s
          editor onto a website. So I built{" "}
          <a
            href="#dungship"
            className="underline underline-offset-4 text-primary"
          >
            DungShip
          </a>{" "}
          in Django and watched my own Markdown turn into a lesson.
        </p>
        <p className="prose-line mt-4">
          I picked up JavaScript and TypeScript along the way. Now I’m curious
          about how coding agents find their way around a project.
        </p>
        <p className="prose-line mt-4">
          I finished my A Levels in November 2026. I’m planning to apply to
          universities around the world to study computer science.
        </p>
      </div>
    </section>
  );
}
