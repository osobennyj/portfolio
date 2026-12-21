"use client";

import { type ReactNode, useMemo } from "react";

import { PACK_BG, type Project } from "@/entities/project";
import {
  ALL_TAGS,
  countByTag,
  filterProjectsByTag,
  getAvailableTags,
  TagFilter,
  type TagFilterValue,
  useTagFilter,
} from "@/features/filter-projects-by-tag";
import { cn } from "@/shared/lib";
import { Container } from "@/shared/ui";
import { ProjectPanel } from "@/widgets/project-panel";

interface ProjectsCatalogProps {
  projects: readonly Project[];
  /** Demo pieces by slug, rendered on the server. */
  windows: Record<string, ReactNode>;
}

export function ProjectsCatalog({ projects, windows }: ProjectsCatalogProps) {
  const tags = useMemo(() => getAvailableTags(projects), [projects]);
  const { tag, select } = useTagFilter(tags);
  const visible = filterProjectsByTag(projects, tag);
  const filterOptions: TagFilterValue[] = [ALL_TAGS, ...tags];
  const counts = Object.fromEntries(filterOptions.map((option) => [option, countByTag(projects, option)])) as Record<
    TagFilterValue,
    number
  >;
  const odd = visible.length % 2 === 1;

  return (
    <>
      <Container className="pb-8 lg:pb-11">
        <TagFilter tags={tags} value={tag} counts={counts} onChange={select} />
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>
      </Container>
      {/* With an odd number of projects the first one takes the full width, so the sheet has no hole. */}
      <ul className="grid lg:grid-cols-2" data-testid="projects-list">
        {visible.map((project, index) => {
          const wide = odd && index === 0;
          return (
            <li key={project.slug} className={cn(wide && "lg:col-span-2", PACK_BG[project.pack])}>
              <ProjectPanel project={project} window={windows[project.slug]} wide={wide} defaultOpen={index === 0} />
            </li>
          );
        })}
      </ul>
    </>
  );
}
