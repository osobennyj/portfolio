import { ArrowRight } from "lucide-react";

import { type Project, ProjectCard } from "@/entities/project";
import { ButtonLink, Section } from "@/shared/ui";

export function FeaturedProjects({ projects }: { projects: readonly Project[] }) {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Five tools I built for my own work"
      description="Each card states the problem and my solution."
      action={
        <ButtonLink href="/projects/" variant="secondary" size="sm">
          All projects <ArrowRight aria-hidden className="size-4" />
        </ButtonLink>
      }
    >
      <div className="grid gap-6 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2 md:[&>*:last-child:nth-child(odd)]:mx-auto md:[&>*:last-child:nth-child(odd)]:w-[calc(50%-0.75rem)]">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} priority={index < 2} />
        ))}
      </div>
    </Section>
  );
}
