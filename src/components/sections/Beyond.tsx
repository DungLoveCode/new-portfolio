"use client";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { CertificateZoom } from "@/components/features/CertificateZoom";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { activities } from "@/data/profile";

function Sketch({ index, alt = "" }: { index: number; alt?: string }) {
  return (
    <span className="sketch" data-art={activities[index].art}>
      <Image
        src="/images/activities/sketches.webp"
        alt={alt}
        width={1254}
        height={1254}
        sizes="(max-width:640px) 90vw, 660px"
      />
    </span>
  );
}

function Excerpts({
  index,
  preview = false,
}: {
  index: number;
  preview?: boolean;
}) {
  const { document, alt } = activities[index];
  if (!document) return null;
  return (
    <span
      data-record={document.file}
      className={preview ? "journal-slip" : "journal-document"}
    >
      {(["heading", "body"] as const).map((part) => (
        <Image
          key={part}
          src={`/images/records/${document.file}-${part}.webp`}
          width={document.width}
          height={document[part]}
          loading={preview ? "lazy" : "eager"}
          sizes={preview ? "110px" : "1100px"}
          alt={!preview && part === "heading" ? alt : ""}
        />
      ))}
    </span>
  );
}

export function Beyond() {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const activity = activities[current];
  function move(step: number) {
    setDirection(step);
    setCurrent(
      (index) => (index + step + activities.length) % activities.length,
    );
  }
  return (
    <section id="beyond" tabIndex={-1} className="frame chapter">
      <h2 className="headline mb-8 md:mb-12">Beyond code</h2>
      <div className="scrapbook">
        {activities.map(({ title, art, detail, caption, document }, index) => (
          <div data-reveal="photo" className="activity" key={art}>
            <Dialog
              onOpenChange={(open) => {
                if (open) {
                  setDirection(0);
                  setCurrent(index);
                }
              }}
            >
              <DialogTrigger asChild>
                <button type="button" className="group block w-full text-left">
                  <span className="journal-print">
                    <Sketch index={index} />
                    <Excerpts index={index} preview />
                  </span>
                  <span className="mt-3 flex items-center gap-2 justify-between font-heading text-xl tracking-tight group-hover:underline sm:text-2xl lg:text-[1.7rem]">
                    {title}
                    <Expand
                      aria-hidden
                      className="size-4 shrink-0 text-primary"
                    />
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-primary">
                    {document
                      ? "View certificate"
                      : "Behind the laptop sticker"}
                  </span>
                  <span className="mt-2 block font-mono text-xs">
                    {caption}
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent
                className="gallery-view max-h-[92dvh] overflow-auto rounded-none p-4 sm:p-6 sm:max-w-3xl"
                onKeyDown={(event) => {
                  if (
                    event.target instanceof HTMLElement &&
                    event.target.closest(".certificate-window")
                  )
                    return;
                  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                    event.preventDefault();
                    move(event.key === "ArrowLeft" ? -1 : 1);
                  }
                }}
              >
                <div
                  aria-live="polite"
                  aria-atomic="true"
                  data-direction={direction}
                  className="grid min-w-0 grid-cols-1 gap-2 pt-3"
                >
                  <div key={activity.title}>
                    <DialogTitle className="font-heading text-3xl font-normal tracking-tight">
                      {activity.title}
                    </DialogTitle>
                    <DialogDescription className="mt-2 text-base text-foreground">
                      {activity.detail}
                    </DialogDescription>
                  </div>
                  {activity.document ? (
                    <div className="min-w-0">
                      <CertificateZoom key={activity.art}>
                        <Excerpts index={current} />
                      </CertificateZoom>
                      <p className="mt-2 text-center text-xs text-muted-foreground">
                        Certificate excerpts · Date of birth omitted
                      </p>
                    </div>
                  ) : (
                    <div>
                      <Sketch index={current} alt={activity.alt} />
                      <p className="mt-4 text-center text-sm">
                        The little red paddle on the cat’s laptop is a nod to my
                        club.
                      </p>
                    </div>
                  )}
                </div>
                <div className="flex items-center justify-between border-t pt-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Previous activity"
                    onClick={() => move(-1)}
                  >
                    <ArrowLeft />
                  </Button>
                  <span className="font-mono">
                    0{current + 1} / 0{activities.length}
                  </span>
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label="Next activity"
                    onClick={() => move(1)}
                  >
                    <ArrowRight />
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            <p className="mt-1 text-[0.96rem] leading-relaxed text-muted-foreground">
              {detail}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
