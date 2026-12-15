import { ArrowDown, Download, Mail, PiggyBank, Users, Wrench } from "lucide-react";

import { type Project } from "@/entities/project";
import { siteConfig } from "@/shared/config";
import { ButtonLink, Container } from "@/shared/ui";

const credentials = [
  { value: "Arkham", label: "CIS community manager since 2023", Icon: Users },
  { value: "$70k+/yr", label: "est. savings from P&G optimization projects", Icon: PiggyBank },
  { value: "5 tools", label: "sample data, no sign‑in", Icon: Wrench },
] as const;

/** Terminal listing order (first site layout, no status column). */
const TERMINAL_SLUGS = ["grid-bot", "discipline-calendar", "clipper", "telegram-alerts", "funding-rate-radar"] as const;

function BuildLog({ projects }: { projects: readonly Project[] }) {
  const known = new Set(projects.map((p) => p.slug));
  const lines = TERMINAL_SLUGS.filter((slug) => known.has(slug));

  return (
    <div className="border-border bg-card/70 relative rounded-2xl border shadow-2xl shadow-black/20 backdrop-blur">
      <div className="border-border flex items-center gap-1.5 border-b px-4 py-3">
        <span className="size-2.5 rounded-full bg-rose-400/80" />
        <span className="size-2.5 rounded-full bg-amber-300/80" />
        <span className="size-2.5 rounded-full bg-emerald-400/80" />
        <span className="text-muted ml-3 font-mono text-xs">~/things-i-built</span>
      </div>
      <div className="space-y-3 p-5 font-mono text-sm">
        <p className="text-muted">
          <span className="text-accent">$</span> ls projects/
        </p>
        <ul className="space-y-2.5">
          {lines.map((slug) => (
            <li key={slug} className="text-fg/90">
              {slug}
            </li>
          ))}
        </ul>
        <p className="text-muted">
          <span className="text-accent">$</span> <span className="animate-caret">▍</span>
        </p>
      </div>
    </div>
  );
}

export function Hero({ projects }: { projects: readonly Project[] }) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div aria-hidden className="hero-glow pointer-events-none absolute inset-0 -z-10" />
      <div aria-hidden className="bg-grid mask-fade pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <Container>
        <p className="border-border bg-card/60 text-muted mb-6 inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm">
          <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden />
          Open to research and analyst roles
        </p>
        <div className="grid gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
          <div>
            <h1 id="hero-title" className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              Here are some facts about me{" "}
              <span className="bg-gradient-to-r from-teal-700 via-sky-700 to-violet-700 bg-clip-text text-transparent dark:from-teal-300 dark:via-sky-300 dark:to-violet-400">
                and things I have built.
              </span>
            </h1>
            <p className="text-muted mt-6 max-w-xl text-lg leading-relaxed sm:text-xl">
              I&apos;m <strong className="text-fg font-medium">{siteConfig.name}</strong>. I am a community manager at
              Arkham and used to be a process engineer at P&amp;G before that.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/#projects" className="w-full sm:w-auto">
                View projects <ArrowDown aria-hidden className="size-4" />
              </ButtonLink>
              <ButtonLink href={siteConfig.cvPath} asset download variant="secondary" className="w-full sm:w-auto">
                <Download aria-hidden className="size-4" /> Download CV
              </ButtonLink>
              <ButtonLink href="/#contact" variant="ghost" className="w-full sm:w-auto">
                <Mail aria-hidden className="size-4" /> Contact
              </ButtonLink>
            </div>
          </div>
          <BuildLog projects={projects} />
        </div>
      </Container>
      <Container className="mt-12 sm:mt-16">
        <ul className="grid gap-4 sm:grid-cols-3">
          {credentials.map(({ value, label, Icon }) => (
            <li
              key={label}
              className="border-border bg-card/70 relative overflow-hidden rounded-2xl border px-6 py-6 text-center lg:px-4 shadow-lg shadow-black/10 backdrop-blur"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-teal-300 via-sky-300 to-violet-400"
              />
              <span
                aria-hidden
                className="bg-accent/10 text-accent mx-auto mb-3 grid size-10 place-items-center rounded-full"
              >
                <Icon className="size-5" />
              </span>
              <p className="text-2xl font-semibold tracking-tight whitespace-nowrap sm:text-3xl">{value}</p>
              <p className="text-muted mx-auto mt-2 max-w-[16rem] text-sm leading-snug text-balance lg:max-w-none lg:text-[clamp(12px,1.25vw,14px)] lg:whitespace-nowrap">{label}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
