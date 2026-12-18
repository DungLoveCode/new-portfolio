import { ZoomIn } from "lucide-react";
import Image from "next/image";
import { CertificateZoom } from "@/components/features/CertificateZoom";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { milestones } from "@/data/profile";
export function Experience() {
  return (
    <section className="mt-12 md:mt-16">
      <h2 className="section-title">Leadership, experience &amp; awards</h2>
      {milestones.map((item) => {
        const src = `/images/records/${item.file}.webp`;
        return (
          <article key={item.file} className="record" data-reveal="">
            <p className="record-label">
              <strong className="text-primary">{item.type}</strong>
              <span className="text-sm text-muted-foreground">{item.date}</span>
            </p>
            <div>
              <h3 className="mt-2 mb-3 text-2xl lg:text-3xl">{item.name}</h3>
              <p>{item.detail}</p>
            </div>
            <Dialog>
              <DialogTrigger asChild>
                <button className="record-open" type="button">
                  <Image
                    src={src}
                    alt=""
                    width={item.width}
                    height={item.height}
                    sizes="180px"
                  />
                  <span>
                    <ZoomIn aria-hidden size={18} />
                    View certificate
                    <span className="sr-only"> for {item.name}</span>
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent className="max-h-[93dvh] grid-cols-1 overflow-auto sm:max-w-4xl">
                <DialogHeader className="pr-9">
                  <DialogTitle className="text-xl font-bold">
                    {item.name}
                  </DialogTitle>
                  <DialogDescription>
                    {item.date}
                    {item.file === "club" &&
                      " · Recognition for my work as president"}
                  </DialogDescription>
                </DialogHeader>
                <CertificateZoom>
                  <Image
                    src={src}
                    width={item.width}
                    height={item.height}
                    sizes="1280px"
                    className="mx-auto mb-3 max-h-[65dvh] object-contain"
                    alt={item.alt}
                  />
                </CertificateZoom>
                <a
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-4"
                >
                  Open full size in a new tab
                </a>
              </DialogContent>
            </Dialog>
          </article>
        );
      })}
    </section>
  );
}
