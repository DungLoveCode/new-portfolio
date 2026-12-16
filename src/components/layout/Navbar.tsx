"use client";

import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { navigation, site } from "@/config/site";
import { MobileNav } from "./MobileNav";
import { ThemeSwitcher } from "./ThemeSwitcher";

function useActiveSection() {
  const [active, setActive] = useState<string>();
  useEffect(() => {
    const update = () => {
      const offset = document.querySelector("header")?.offsetHeight ?? 0;
      const hash = window.location.hash.slice(1);
      const atEnd =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 2;
      let current: string | undefined;
      for (const { id } of navigation) {
        const bounds = document.getElementById(id)?.getBoundingClientRect();
        if (!bounds?.height) continue;
        if (bounds.top <= offset + 32) current = id;
        // Several short destinations can share the last possible scroll position.
        if (
          atEnd &&
          hash === id &&
          bounds.top >= offset - 2 &&
          bounds.top < window.innerHeight
        ) {
          setActive(id);
          return;
        }
        if (atEnd && bounds.top < window.innerHeight) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    window.addEventListener("hashchange", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      window.removeEventListener("hashchange", update);
    };
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const reduce = useReducedMotion();
  return (
    <header
      className={`mast sticky top-0 z-30 ${active ? "reading" : "cover"}`}
    >
      <div className="frame flex h-(--header-height) items-center justify-between">
        <a
          className="flex min-h-11 items-center"
          href="/#top"
          aria-label={`${site.name}, home`}
        >
          <Image
            src="/branding/symbol-white.svg"
            alt=""
            width={60}
            height={60}
            className={
              active
                ? "hidden size-12 md:size-15 dark:block"
                : "size-12 md:size-15"
            }
          />
          {active && (
            <Image
              src="/branding/symbol-cobalt.svg"
              width={60}
              height={60}
              className="size-12 md:size-15 dark:hidden"
              alt=""
            />
          )}
        </a>
        <nav
          aria-label="Main"
          className="hidden items-center gap-5 font-medium md:flex lg:gap-9 lg:text-lg"
        >
          {navigation.map(({ id, label }) => (
            <a
              key={id}
              aria-current={active === id ? "location" : undefined}
              className="nav-link relative inline-flex min-h-11 items-center"
              href={`/#${id}`}
            >
              {label}
              {active === id && (
                <motion.span
                  layoutId="section-indicator"
                  transition={{
                    duration: reduce ? 0 : 0.22,
                    ease: [0.22, 0.68, 0.22, 1],
                  }}
                  className="absolute inset-x-0 bottom-1 h-0.5 bg-current"
                />
              )}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-1">
          <ThemeSwitcher />
          <MobileNav active={active} />
        </div>
      </div>
    </header>
  );
}
