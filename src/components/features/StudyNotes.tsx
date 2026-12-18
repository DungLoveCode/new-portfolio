"use client";

import { ChevronDown, ChevronUp } from "lucide-react";
import { type ReactNode, useRef } from "react";

export function StudyNotes({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  const summary = useRef<HTMLElement>(null);
  return (
    <details
      onToggle={(event) => {
        if (event.currentTarget.open)
          summary.current?.scrollIntoView({ block: "start" });
      }}
    >
      <summary ref={summary}>
        {title}
        <ChevronDown aria-hidden />
      </summary>
      {children}
      <button
        type="button"
        className="text-link mb-4"
        onClick={(event) => {
          const details = event.currentTarget.closest("details");
          if (details) details.open = false;
          summary.current?.focus({ preventScroll: true });
          summary.current?.scrollIntoView({ block: "center" });
        }}
      >
        Close case study <ChevronUp aria-hidden size={18} />
      </button>
    </details>
  );
}
