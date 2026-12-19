"use client";
import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { site } from "@/config/site";

export function EmailAddress() {
  const [status, setStatus] = useState("");
  async function copy() {
    try {
      await navigator.clipboard.writeText(site.email);
      setStatus("Email copied");
    } catch {
      setStatus("Select the address above to copy it manually.");
    }
  }
  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <a
          className="text-link select-all break-all text-[clamp(1rem,2vw,1.5rem)] font-bold"
          href={`mailto:${site.email}`}
        >
          {site.email}
        </a>
        <Button
          type="button"
          variant="ghost"
          className="min-h-11 px-2"
          data-copied={status === "Email copied"}
          aria-label="Copy email address"
          onClick={copy}
        >
          {status === "Email copied" ? (
            <Check />
          ) : (
            <>
              <Copy />
              Copy
            </>
          )}
        </Button>
      </div>
      <output className="block min-h-6 text-sm">{status}</output>
    </>
  );
}
