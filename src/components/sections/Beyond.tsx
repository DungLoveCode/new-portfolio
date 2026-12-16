"use client";
import { ArrowLeft, ArrowRight, Expand } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { activities } from "@/data/profile";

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
        {activities.map(({ title, art, detail }, index) => (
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
                <button type="button" className="group w-full text-left">
                  <Image
                    className="w-full motion-safe:transition-transform group-hover:motion-safe:-rotate-2"
                    alt=""
                    src={`/images/activities/${art}.svg`}
                    width={400}
                    height={480}
                  />
                  <span className="mt-5 flex items-center gap-2 justify-between font-heading text-xl tracking-tight group-hover:underline sm:text-2xl lg:text-3xl">
                    {title}
                    <Expand
                      aria-hidden
                      className="size-4 shrink-0 text-primary"
                    />
                  </span>
                </button>
              </DialogTrigger>
              <DialogContent
                className="gallery-view max-h-[92dvh] overflow-auto rounded-none p-6 sm:max-w-3xl"
                onKeyDown={(event) => {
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
                  className="grid items-center gap-6 pt-7 sm:grid-cols-2"
                >
                  <Image
                    key={activity.art}
                    src={`/images/activities/${activity.art}.svg`}
                    width={400}
                    height={480}
                    alt={activity.alt}
                    className="mx-auto max-h-[46dvh] sm:max-h-[60dvh] w-full object-contain"
                  />
                  <div key={activity.title}>
                    <DialogTitle className="font-heading text-4xl font-normal tracking-tight">
                      {activity.title}
                    </DialogTitle>
                    <DialogDescription className="mt-3 text-lg text-foreground">
                      {activity.detail}
                    </DialogDescription>
                  </div>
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
            <p className="mt-2 text-[0.96rem] leading-relaxed text-muted-foreground">
              {detail}
            </p>
          </div>
        ))}
      </div>
      <blockquote
        data-reveal=""
        className="mx-auto mt-14 max-w-[32ch] text-center font-heading text-3xl leading-tight tracking-tight text-primary md:mt-24 md:text-5xl"
      >
        “The only man who never makes a mistake is the man who never does
        anything.”
      </blockquote>
    </section>
  );
}
