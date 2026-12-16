import { ArrowUp } from "lucide-react";

import { site } from "@/config/site";

export function Footer() {
  return (
    <footer className="frame flex flex-wrap items-center justify-between gap-3 py-5 text-sm">
      <span>© 2026 {site.name}</span>
      <a
        href="#top"
        className="inline-flex min-h-11 items-center gap-2 hover:underline"
      >
        Back to top
        <ArrowUp size={16} />
      </a>
    </footer>
  );
}
