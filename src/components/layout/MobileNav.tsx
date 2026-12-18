"use client";

import { ArrowDownRight, Menu, X } from "lucide-react";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { navigation } from "@/config/site";

export function MobileNav({ active }: { active?: string }) {
  const destination = useRef<string | null>(null);
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          type="button"
          className="group lg:hidden"
          aria-label="Navigation menu"
        >
          <Menu className="size-6 group-data-[state=open]:hidden" />
          <X className="hidden size-6 group-data-[state=open]:block" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        portalled={false}
        aria-label="Navigation"
        align="end"
        sideOffset={16}
        className="mobile-index w-[calc(100vw-2*var(--gutter))] rounded-none border-t-2 border-primary p-4 shadow-xl"
        onCloseAutoFocus={(event) => {
          const id = destination.current;
          destination.current = null;
          if (!id) return;
          const target = document.getElementById(id);
          if (target) {
            event.preventDefault();
            target.focus({ preventScroll: true });
          }
        }}
      >
        <DropdownMenuGroup>
          {navigation.map(({ id, label }, index) => (
            <DropdownMenuItem
              key={id}
              className="gap-4 rounded-none border-b py-3 text-2xl tracking-tight last:border-none aria-current:text-primary"
              asChild
              onSelect={() => {
                destination.current = id;
              }}
            >
              <a
                aria-current={id === active ? "location" : undefined}
                href={`/#${id}`}
              >
                <span aria-hidden className="font-mono text-xs text-primary">
                  0{index + 1}
                </span>
                {label}
                <ArrowDownRight aria-hidden className="ml-auto" />
              </a>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
