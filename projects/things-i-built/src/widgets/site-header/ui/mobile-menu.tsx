"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { navigation, siteConfig } from "@/shared/config";
import { ButtonLink } from "@/shared/ui";

/** Small-screen menu. It closes on a tap outside, on Escape, on a link and on a page change. */
export function MobileMenu() {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    ref.current?.removeAttribute("open");
  }, [pathname]);

  useEffect(() => {
    const close = () => ref.current?.removeAttribute("open");
    function onPointerDown(event: PointerEvent) {
      if (ref.current?.open && !ref.current.contains(event.target as Node)) close();
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") close();
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details ref={ref} className="group lg:hidden">
      <summary className="bg-pink text-ink flex min-h-12 min-w-21 cursor-pointer list-none items-center justify-center px-4 text-[1.0625rem] font-bold [&::-webkit-details-marker]:hidden">
        <span className="group-open:hidden">Menu</span>
        <span className="hidden group-open:inline">Close</span>
      </summary>
      <nav
        aria-label="Main"
        className="bg-pink text-ink border-ink absolute inset-x-0 top-full border-b-[10px] px-5 pt-1.5 pb-5"
      >
        <ul>
          {navigation.map((item) => (
            <li key={item.href} className="border-ink not-first:border-t-[3px]">
              <Link
                href={item.href}
                onClick={() => ref.current?.removeAttribute("open")}
                className="display flex min-h-14 items-center text-[1.625rem]"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href={siteConfig.cvPath} asset download className="mt-2 w-full">
          Download CV
        </ButtonLink>
      </nav>
    </details>
  );
}
