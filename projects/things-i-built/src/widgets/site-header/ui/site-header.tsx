import { Download } from "lucide-react";
import Link from "next/link";

import { ThemeToggle } from "@/features/theme-toggle";
import { navigation, siteConfig } from "@/shared/config";
import { ButtonLink, Container } from "@/shared/ui";

import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="border-border/60 bg-bg/75 supports-[backdrop-filter]:bg-bg/60 sticky top-0 z-40 border-b backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between gap-4">
        <ButtonLink href="/" size="sm" className="shrink-0">
          {siteConfig.shortName}
          <span className="sr-only">, {siteConfig.name}, home</span>
        </ButtonLink>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-muted hover:text-fg focus-visible:outline-accent inline-flex min-h-11 items-center rounded-full px-3.5 text-sm transition-colors focus-visible:outline-2"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <ButtonLink href={siteConfig.cvPath} asset download size="sm" className="hidden sm:inline-flex">
            <Download aria-hidden className="size-4" /> CV
          </ButtonLink>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
