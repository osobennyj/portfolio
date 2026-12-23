import { PACK_BG, type Project } from "@/entities/project";
import { cn } from "@/shared/lib";
import { Container } from "@/shared/ui";
import { ProjectPanel } from "@/widgets/project-panel";
import { ProjectWindow } from "@/widgets/project-window";

export function FeaturedProjects({ projects }: { projects: readonly Project[] }) {
  return (
    <section id="projects" aria-labelledby="projects-title" className="bg-green">
      <Container className="pt-13 pb-7 lg:pt-21 lg:pb-11">
        <h2
          id="projects-title"
          className="display text-pink text-[clamp(2.3125rem,4.45vw,4rem)] leading-[1.02] text-balance"
        >
          Five tools I built for my own work
        </h2>
      </Container>
      {/* The first project gets the full width, the rest go in pairs. */}
      <ul className="grid lg:grid-cols-2">
        {projects.map((project, index) => (
          <li key={project.slug} className={cn(index === 0 && "lg:col-span-2", PACK_BG[project.pack])}>
            <ProjectPanel
              project={project}
              window={<ProjectWindow slug={project.slug} wide />}
              wide={index === 0}
              defaultOpen={index === 0}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
