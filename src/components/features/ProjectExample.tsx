import Image from "next/image";
import type { projects } from "@/data/projects";

export function ProjectExample({
  slug,
}: {
  slug: (typeof projects)[number]["slug"];
}) {
  if (slug === "thu-dental") {
    return (
      <figure className="mt-7 flex flex-wrap items-center gap-7 bg-secondary p-6">
        <Image
          src="/images/projects/thu-mobile-watercolour.png"
          width={780}
          height={1688}
          sizes="180px"
          className="mx-auto w-44 shadow-lg"
          alt="Thu Dental mobile homepage with the booking link beside the menu."
        />
        <figcaption className="mx-auto max-w-56 flex-1 basis-44 text-lg">
          <span
            className="block font-heading text-3xl italic text-primary"
            lang="vi"
          >
            Đặt lịch
          </span>
          The booking link stays beside the mobile menu. Below the introduction,
          patients can call the clinic or view prices.
        </figcaption>
      </figure>
    );
  }
  if (slug === "dungship") {
    return (
      <figure className="mt-7">
        <figcaption className="mb-3 text-sm text-muted-foreground">
          An example of the same tutorial in Markdown and on the page
        </figcaption>
        <pre className="bg-ink p-5 text-paper text-sm whitespace-pre-wrap">
          <code>
            {
              "## Hello, Django\n\nStart the server with `python manage.py runserver`."
            }
          </code>
        </pre>
        <div className="bg-secondary p-5">
          <strong className="mb-3 block text-2xl tracking-tight">
            Hello, Django
          </strong>
          Start the server with{" "}
          <code className="text-sm text-primary">
            python manage.py runserver
          </code>
          .
        </div>
      </figure>
    );
  }
  return (
    <figure className="mt-7 bg-secondary p-6">
      <figcaption className="mb-5 text-sm text-muted-foreground">
        Example of a 25-minute session with a lost response
      </figcaption>
      <ol className="divide-y">
        {["First save", "Retry with the same receipt"].map((step) => (
          <li
            key={step}
            className="flex items-center justify-between gap-3 py-3"
          >
            {step}
            <span className="shrink-0 font-heading text-2xl italic text-primary">
              25 min total
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
