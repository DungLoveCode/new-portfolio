"use client";

import { Expand, ExternalLink } from "lucide-react";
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

const mobile = "/images/projects/thu-mobile-watercolour.png";

export function ClinicPreview({
  screenshot,
  alt,
}: {
  screenshot: string;
  alt: string;
}) {
  const [phone, setPhone] = useState(false);
  const source = phone ? mobile : screenshot;
  return (
    <Dialog
      onOpenChange={(open) => {
        if (open) setPhone(window.matchMedia("(max-width: 767px)").matches);
      }}
    >
      <DialogTrigger asChild>
        <button
          type="button"
          className="clinic"
          aria-label="Enlarge Thu Dental Clinic preview"
        >
          <Image
            src={screenshot}
            alt={alt}
            width={1440}
            height={900}
            sizes="(max-width:767px) 80vw, 550px"
          />
          <Image
            src={mobile}
            alt=""
            width={780}
            height={1688}
            sizes="(max-width:767px) 21vw, 150px"
          />
          <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-card shadow-sm">
            <Expand aria-hidden size={18} />
          </span>
        </button>
      </DialogTrigger>
      <DialogContent className="max-h-[94dvh] grid-cols-1 overflow-auto sm:max-w-5xl">
        <DialogTitle className="pr-10 font-heading text-2xl">
          Thu Dental Clinic
        </DialogTitle>
        <DialogDescription className="sr-only">
          Compare the desktop and mobile homepages.
        </DialogDescription>
        <div className="flex flex-wrap items-center gap-2">
          {["Desktop", "Mobile"].map((view) => (
            <Button
              key={view}
              type="button"
              variant="ghost"
              className="min-h-11 px-3 aria-pressed:bg-secondary aria-pressed:underline underline-offset-4"
              aria-pressed={phone === (view === "Mobile")}
              onClick={() => setPhone(view === "Mobile")}
            >
              {view}
            </Button>
          ))}
          <a
            className="text-link ml-auto"
            href={source}
            target="_blank"
            rel="noreferrer"
          >
            Full size <ExternalLink aria-hidden size={16} />
          </a>
        </div>
        <section
          aria-label={phone ? "Mobile screenshot" : "Desktop screenshot"}
          // biome-ignore lint/a11y/noNoninteractiveTabindex: Keyboard users scroll the screenshot here.
          tabIndex={0}
          className="max-h-[65dvh] overflow-auto rounded-lg bg-secondary"
          key={source}
        >
          <Image
            src={source}
            alt={
              phone ? "Mobile homepage showing the menu and booking link" : alt
            }
            width={phone ? 780 : 1440}
            height={phone ? 1688 : 900}
            sizes={phone ? "400px" : "1024px"}
            className={phone ? "mx-auto w-full max-w-[400px]" : "w-full"}
          />
        </section>
      </DialogContent>
    </Dialog>
  );
}
