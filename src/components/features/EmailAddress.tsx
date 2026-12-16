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
          className="text-link select-all font-heading text-[clamp(1.125rem,5.6vw,2.6rem)] italic md:text-[min(2.55vw,2.6rem)]"
          href={`mailto:${site.email}`}
        >
          {site.email}
        </a>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          data-copied={status === "Email copied"}
          aria-label="Copy email address"
          onClick={copy}
        >
          {status === "Email copied" ? <Check /> : <Copy />}
        </Button>
      </div>
      <output className="block min-h-6 text-sm">{status}</output>
    </>
  );
}
