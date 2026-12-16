import { milestones } from "@/data/profile";
export function Experience() {
  return (
    <section className="mt-14 border-t pt-12 md:mt-20">
      <h2 className="section-title">Experience &amp; awards</h2>
      <div className="grid gap-8 md:grid-cols-[1.3fr_1fr] md:gap-[7%]">
        {milestones.map((item) => (
          <div
            data-reveal=""
            key={item.name}
            className="last:border-l-2 last:border-primary last:pl-6"
          >
            <p className="font-mono text-sm text-primary">
              {item.date} &nbsp; / &nbsp; {item.type}
            </p>
            <h3 className="my-3 text-2xl font-semibold tracking-tight lg:text-3xl">
              {item.name}
            </h3>
            <p className="prose-line">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
