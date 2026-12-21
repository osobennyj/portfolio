import Link from "next/link";
import { notFound } from "next/navigation";

import {
  PACK_BG,
  packTitle,
  type Project,
  ProjectGallery,
  ProjectLabel,
  resolveProjectLiveHref,
  StatusTag,
} from "@/entities/project";
import { getProjectCaseStudy, getProjects } from "@/entities/project/server";
import { cn, formatMonthYear } from "@/shared/lib";
import { buildPageMetadata } from "@/shared/seo";
import { ButtonLink, Container, MarkdownContent } from "@/shared/ui";
import { ProjectWindow } from "@/widgets/project-window";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function buildProjectMetadata(slug: string) {
  const project = getProjects().find((item) => item.slug === slug);
  if (!project) return null;
  return buildPageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${project.slug}/`,
    type: "article",
  });
}

export function getProjectStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}

function Arrow({ back = false, className }: { back?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className={cn("shrink-0", back && "rotate-180", className)}>
      <path d="M3 10h13M10.500 4.500L16 10l-5.500 5.500" fill="none" stroke="currentColor" strokeWidth="2.6" />
    </svg>
  );
}

function NextProject({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}/`} className={cn("text-ink block", PACK_BG[project.pack])}>
      <Container className="flex items-center justify-between gap-5 py-5.5 lg:py-9">
        <span>
          <span className="block font-bold">Next on the shelf</span>
          <span className="display mt-1 block text-[2rem] leading-none font-stretch-86% lg:text-6xl">
            {project.title}
          </span>
        </span>
        <Arrow className="size-7.5 lg:size-12" />
      </Container>
    </Link>
  );
}

export async function ProjectDetailsPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const study = await getProjectCaseStudy(slug);
  if (!study) notFound();

  const { project, html } = study;
  const demo = resolveProjectLiveHref(project.slug, project.links.live);
  const live = project.status === "live";
  const all = getProjects();
  const next = all[(all.findIndex((item) => item.slug === slug) + 1) % all.length];

  return (
    <article>
      <header className={PACK_BG[project.pack]}>
        <Container className="pt-3 pb-7 lg:pt-5 lg:pb-13">
          <Link
            href="/projects/"
            className="inline-flex min-h-12 items-center gap-2.5 font-bold underline-offset-4 hover:underline"
          >
            <Arrow back className="size-4.5" />
            All projects
          </Link>
          <div className="mt-2 flex flex-wrap items-end justify-between gap-x-14 gap-y-4.5 lg:mt-5">
            <h1 className="display text-[clamp(3.125rem,8.1vw,6.500rem)] leading-[.96] font-stretch-92%">
              {packTitle(project.title).map((line, index) => (
                <span key={line} className="block">
                  {line}
                  {index === 0 ? " " : null}
                </span>
              ))}
            </h1>
            <div className="flex max-w-130 flex-[1_1_20rem] flex-col items-start gap-3.5">
              <StatusTag project={project} />
              <p className="leading-[1.35] lg:text-xl">{project.tagline}</p>
              {demo ? (
                <ButtonLink href={demo} asset>
                  {live ? "Open the live page" : "Open the demo"}
                </ButtonLink>
              ) : null}
            </div>
          </div>
        </Container>
      </header>
      <div aria-hidden className="bg-ink h-2.5 lg:h-3.5" />

      <div className="bg-mint">
        <Container className="pt-8 pb-13 lg:pt-16 lg:pb-24">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
            <div className={cn("self-start p-5 lg:p-9", project.pack === "white" ? "bg-white" : PACK_BG[project.pack])}>
              <ProjectWindow slug={project.slug} />
            </div>
            <div>
              <ProjectLabel project={project} />
              <dl className="leading-snug">
                <div className="border-ink border-t-2 py-2.5">
                  <dt className="inline font-bold">Role: </dt>
                  <dd className="inline">{project.role}</dd>
                </div>
                <div className="border-ink border-y-2 py-2.5">
                  <dt className="inline font-bold">Date: </dt>
                  <dd className="inline">{formatMonthYear(project.date)}</dd>
                </div>
              </dl>
            </div>
          </div>

          <section aria-label="Case study" className="mt-13 lg:mt-20">
            <MarkdownContent html={html} />
          </section>

          {project.gallery && project.gallery.length > 0 ? (
            <ProjectGallery title={project.galleryTitle ?? "Screens"} items={project.gallery} />
          ) : null}
          <p className="mt-13 text-base lg:mt-16">Research and journaling tool. Not investment advice.</p>
        </Container>
      </div>

      {next && next.slug !== slug ? <NextProject project={next} /> : null}
    </article>
  );
}
