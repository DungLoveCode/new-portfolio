"use client";

import { ZoomIn, ZoomOut } from "lucide-react";
import { type ReactNode, useRef, useState } from "react";
import { Button } from "@/components/ui/button";

export function CertificateZoom({ children }: { children: ReactNode }) {
  const [zoomed, setZoomed] = useState(false);
  const viewport = useRef<HTMLElement>(null);
  return (
    <div className="min-w-0">
      <Button
        variant="ghost"
        type="button"
        className="mb-1 min-h-11"
        onClick={() => {
          setZoomed(!zoomed);
          requestAnimationFrame(() => {
            const area = viewport.current;
            if (area)
              area.scrollTo((area.scrollWidth - area.clientWidth) / 2, 0);
          });
        }}
      >
        {zoomed ? <ZoomOut /> : <ZoomIn />}
        {zoomed ? "Fit certificate" : "Zoom in"}
      </Button>
      <section
        ref={viewport}
        className="certificate-window"
        aria-label="Certificate image"
        tabIndex={zoomed ? 0 : undefined}
        data-zoomed={zoomed}
      >
        {children}
      </section>
    </div>
  );
}
