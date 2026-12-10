"use client";

import { Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

import { navigation, siteConfig } from "@/shared/config";
import { withBasePath } from "@/shared/lib";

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
    <details ref={ref} className="group relative md:hidden">
      <summary
        aria-label="Open menu"
        className="text-muted hover:bg-card hover:text-fg focus-visible:outline-accent flex size-11 cursor-pointer list-none items-center justify-center rounded-full focus-visible:outline-2 [&::-webkit-details-marker]:hidden"
      >
        <Menu aria-hidden className="size-5" />
      </summary>
      <nav
        aria-label="Mobile"
        className="border-border bg-card absolute right-0 mt-2 w-56 rounded-2xl border p-2 shadow-2xl"
      >
        <ul>
          {navigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={() => ref.current?.removeAttribute("open")}
                className="hover:bg-bg block rounded-xl px-3 py-3 text-sm"
              >
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={withBasePath(siteConfig.cvPath)}
              download
              className="text-accent hover:bg-bg block rounded-xl px-3 py-3 text-sm"
            >
              Download CV
            </a>
          </li>
        </ul>
      </nav>
    </details>
  );
}
