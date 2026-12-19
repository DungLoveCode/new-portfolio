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

function Excerpts({ index }: { index: number }) {
  const { document, alt } = activities[index];
  if (!document) return null;
  return (
    <span data-record={document.file} className="journal-document">
      {(["heading", "body"] as const).map((part) => (
        <Image
          key={part}
          src={`/images/records/${document.file}-${part}.webp`}
          width={document.width}
          height={document[part]}
          loading="eager"
          sizes="1100px"
          alt={part === "heading" ? alt : ""}
        />
      ))}
    </span>
  );
}

export function Beyond() {
  const [current, setCurrent] = useState(0);

  const activity = activities[current];
  function move(step: number) {
    setCurrent(
      (index) => (index + step + activities.length) % activities.length,
    );
  }
  return (
    <section id="beyond" tabIndex={-1} className="frame chapter">
      <h2 className="headline mb-8 md:mb-12">Beyond code</h2>
      <div className="scrapbook">
        {activities.map(({ title, art, detail, caption, document }, index) => (
          <article className="activity" data-entry={art} key={art}>
            {art === "meal" ? (
              <Image
                src="/images/activities/happy-meal.webp"
                alt="Dung handing a wrapped meal to a patient at the hospital."
                width={378}
                height={730}
                className="meal-photo"
                sizes="(max-width:767px) 36vw, 312px"
              />
            ) : (
              <Sketch index={index} />
            )}
            <div className="activity-copy">
              <h3>{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{caption}</p>
              <p className="activity-detail mt-3 leading-relaxed">{detail}</p>
              <Dialog
                onOpenChange={(open) => {
                  if (open) {
                    setCurrent(index);
                  }
                }}
              >
                <DialogTrigger asChild>
                  <button type="button" className="text-link mt-1">
                    <Expand aria-hidden size={16} />
                    {document ? "View certificate" : "Behind the sticker"}
                    <span className="sr-only"> for {title}</span>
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
                    if (
                      event.key === "ArrowLeft" ||
                      event.key === "ArrowRight"
                    ) {
                      event.preventDefault();
                      move(event.key === "ArrowLeft" ? -1 : 1);
                    }
                  }}
                >
                  <div
                    aria-live="polite"
                    aria-atomic="true"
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
                          The little red paddle on the cat’s laptop is a nod to
                          my club.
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
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
