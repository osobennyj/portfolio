import type { Metadata } from "next";

import { getProjects } from "@/entities/project/server";
import { buildPageMetadata } from "@/shared/seo";
import { Container } from "@/shared/ui";
import { ContactBlock } from "@/widgets/contact-block";
import { ProjectWindow } from "@/widgets/project-window";
import { ProjectsCatalog } from "@/widgets/projects-catalog";

export const projectsListMetadata: Metadata = buildPageMetadata({
  title: "Projects",
  description:
    "Five tools built with AI coding assistants: a funding-rate scanner, grid bot results, a trading discipline journal, Telegram alert bots and a clip maker for X.",
  path: "/projects/",
});

export function ProjectsListPage() {
  const projects = getProjects();
  const windows = Object.fromEntries(projects.map(({ slug }) => [slug, <ProjectWindow key={slug} slug={slug} wide />]));

  return (
    <div className="bg-green">
      <Container className="pt-8 pb-7 text-white lg:pt-14 lg:pb-9">
        <h1 className="display text-pink text-[clamp(3.25rem,7.8vw,7rem)] leading-[.92] font-stretch-104%">Projects</h1>
        <p className="mt-4 max-w-150 lg:mt-6 lg:text-[1.375rem] lg:leading-[1.35]">
          Each case study covers the problem, my decisions, the architecture and the limits.
        </p>
      </Container>
      <ProjectsCatalog projects={projects} windows={windows} />
      <ContactBlock />
    </div>
  );
}
