import type { ReactNode } from "react";

import { PACK_BG, packTitle, type Project, ProjectLabel, resolveProjectLiveHref, StatusTag } from "@/entities/project";
import { cn } from "@/shared/lib";
import { ButtonLink, MobileDisclosure } from "@/shared/ui";

interface ProjectPanelProps {
  project: Project;
  /** A piece of the demo, rendered on the server. */
  window: ReactNode;
  /** Full-width panel with the window next to the text. */
  wide?: boolean;
  defaultOpen?: boolean;
}

function Title({ title, className, stretch }: { title: string; className?: string; stretch: string }) {
  return (
    <span className={cn("display block leading-none", className)} style={{ fontStretch: stretch }}>
      {packTitle(title).map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </span>
  );
}

/** One project as a flush colour sheet: an accordion row on phones, a full panel on large screens. */
export function ProjectPanel({ project, window, wide = false, defaultOpen = false }: ProjectPanelProps) {
  const demo = resolveProjectLiveHref(project.slug, project.links.live);
  const live = project.status === "live";

  const actions = (
    <div className="flex flex-wrap gap-x-3.5 gap-y-2">
      {demo ? (
        <ButtonLink href={demo} asset aria-label={`${project.title}: open the ${live ? "live page" : "demo"}`}>
          {live ? "Open the live page" : "Open the demo"}
        </ButtonLink>
      ) : null}
      <ButtonLink href={`/projects/${project.slug}/`} variant="text" aria-label={`${project.title}: case study`}>
        Case study
      </ButtonLink>
    </div>
  );

  return (
    <article className={cn("h-full", PACK_BG[project.pack])}>
      <MobileDisclosure
        defaultOpen={defaultOpen}
        className={cn(
          "mx-auto h-full px-5",
          wide
            ? "max-w-[90rem] lg:grid lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:px-20 lg:py-15"
            : "lg:flex lg:flex-col lg:px-[clamp(2rem,4vw,3.5rem)] lg:pt-13 lg:pb-10",
        )}
        summary={<Title title={project.title} stretch="86%" className="py-5 text-[2.125rem]" />}
        heading={
          wide ? (
            <>
              <h3>
                <Title title={project.title} stretch="96%" className="text-[clamp(3rem,6.4vw,5.75rem)]" />
              </h3>
              <StatusTag project={project} className="mt-6 mb-8" />
            </>
          ) : (
            <div className="flex items-start justify-between gap-5">
              <h3>
                <Title title={project.title} stretch="88%" className="text-[clamp(2.75rem,4.3vw,3.875rem)]" />
              </h3>
              <StatusTag project={project} />
            </div>
          )
        }
        bodyClassName={cn(
          "grid grid-cols-[minmax(0,1fr)] gap-5 pb-7 lg:pb-0",
          wide ? "lg:contents" : "lg:flex lg:flex-1 lg:flex-col lg:gap-8 lg:pt-8",
        )}
      >
        <div className="lg:hidden">
          <StatusTag project={project} />
        </div>
        <div
          className={
            wide ? "lg:col-start-2 lg:row-span-2 lg:row-start-1" : "lg:flex lg:flex-1 lg:flex-col lg:justify-center"
          }
        >
          {window}
        </div>
        <div className={cn("grid content-start gap-5", wide ? "lg:col-start-1 lg:row-start-2 lg:gap-8" : "lg:gap-8")}>
          <ProjectLabel project={project} />
          {actions}
        </div>
      </MobileDisclosure>
    </article>
  );
}
