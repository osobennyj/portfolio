import Link from "next/link";

import { navigation, siteConfig } from "@/shared/config";
import { ButtonLink, Container } from "@/shared/ui";

import { MobileMenu } from "./mobile-menu";

export function SiteHeader() {
  return (
    <header className="bg-green relative z-40 text-white">
      <Container className="flex items-center justify-between gap-4 pt-2.5 pb-2 lg:pt-5 lg:pb-3">
        <Link
          href="/"
          className="display text-pink inline-flex min-h-12 items-center text-lg font-extrabold font-stretch-100% lg:text-[1.375rem]"
        >
          {siteConfig.name}
          <span className="sr-only">, home</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-7">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-12 items-center text-[1.1875rem] font-semibold underline-offset-4 hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <ButtonLink href={siteConfig.cvPath} asset download variant="pink">
                Download CV
              </ButtonLink>
            </li>
          </ul>
        </nav>

        <MobileMenu />
      </Container>
    </header>
  );
}
