import type { Project } from "@/entities/project";
import { siteConfig } from "@/shared/config";
import { ButtonLink, Container } from "@/shared/ui";

import { Shelf } from "./shelf";

export function Hero({ projects }: { projects: readonly Project[] }) {
  return (
    <div className="bg-green text-white">
      <section aria-labelledby="hero-title">
        <Container className="pt-5 lg:pt-6">
          <h1
            id="hero-title"
            className="display text-pink text-[clamp(2.5rem,11.5vw,4.5rem)] leading-[.98] tracking-[-.012em] lg:text-[clamp(4rem,6.7vw,6.0625rem)] lg:leading-[.92] lg:font-stretch-110%"
          >
            Here are some facts about me and things I have built.
          </h1>
          <div className="mt-4 lg:mt-6.5 lg:flex lg:items-center lg:justify-between lg:gap-12">
            <p className="max-w-175 leading-[1.35] lg:text-[1.375rem]">
              I am a community manager at Arkham and used to be a process engineer at P&amp;G before that. Open to
              research and analyst roles.
            </p>
            <div className="mt-4.5 grid max-w-md grid-cols-2 gap-2 lg:mt-0 lg:block lg:shrink-0">
              <ButtonLink href="/#projects" variant="lemon" className="px-0 lg:min-h-14 lg:px-7 lg:text-xl">
                View projects
              </ButtonLink>
              <ButtonLink href={siteConfig.cvPath} asset download variant="white" className="px-0 lg:hidden">
                Download CV
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>
      <Shelf projects={projects} />
    </div>
  );
}
