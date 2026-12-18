import { results } from "@/data/a-levels";
import { schools } from "@/data/profile";
export function Education() {
  return (
    <section aria-labelledby="school">
      <h2 data-reveal="" id="school" className="headline mb-8 md:mb-12">
        Education
      </h2>
      <div className="grid items-start gap-10 md:grid-cols-[1fr_1.12fr] md:gap-[7%]">
        <ol className="ml-1 border-l border-primary">
          {schools.map((school) => (
            <li
              key={school.name}
              className="group relative mb-5 pl-6 last:mb-0 before:absolute before:top-1 before:-left-1.5 before:size-3 before:rounded-full before:bg-primary"
            >
              <span className="font-mono text-sm text-primary">
                {school.date}
              </span>
              <h3 className="mt-1 text-xl font-medium tracking-tight group-first:text-2xl">
                {school.name}
              </h3>
              {school.detail && (
                <p className="prose-line mt-2">{school.detail}</p>
              )}
            </li>
          ))}
        </ol>
        <section data-reveal="" id="a-levels" aria-labelledby="results-heading">
          <p className="mb-2 font-mono text-sm text-primary">
            Cambridge International · 2026
          </p>
          <h3
            id="results-heading"
            className="font-heading text-3xl tracking-tight"
          >
            A Level results
          </h3>
          <dl className="mt-5 border-b">
            {results.map(({ subject, code, result }) => (
              <div
                key={code}
                className="flex items-center justify-between gap-3 border-t py-3"
              >
                <dt className="flex flex-wrap items-baseline gap-x-3 font-medium lg:text-lg">
                  {subject}
                  <span className="font-mono text-xs text-muted-foreground">
                    {code}
                  </span>
                </dt>
                <dd
                  className={
                    result
                      ? "shrink-0 mark-result font-heading text-2xl font-bold lg:text-3xl"
                      : "text-sm text-muted-foreground"
                  }
                >
                  {result ?? "Pending"}
                </dd>
              </div>
            ))}
          </dl>
          {results.some(({ result }) => result === null) && (
            <p className="mt-4 text-sm text-muted-foreground">
              Pending results expected on{" "}
              <time dateTime="2027-01-07">7 January 2027</time>
            </p>
          )}
        </section>
      </div>
    </section>
  );
}
