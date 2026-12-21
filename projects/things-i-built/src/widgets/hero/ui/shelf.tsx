"use client";

import { type CSSProperties, type ReactNode, useState } from "react";

import { PACK_BG, PACK_SIDE, packTitle, type Project, resolveProjectLiveHref, StatusTag } from "@/entities/project";
import { cn } from "@/shared/lib";
import { ButtonLink } from "@/shared/ui";

import { PACK_ART } from "./pack-art";

type Shape = "box" | "pouch" | "can";

interface PackSpec {
  shape: Shape;
  /** Phone width, height and name size; then the same for large screens; then the back text size. */
  size: [number, number, number, number, number, number, number];
  stretch: number;
}

const DEFAULT_SPEC: PackSpec = { shape: "box", size: [226, 356, 34, 230, 350, 36, 17], stretch: 84 };

/** Each name is fitted to its own pack, so the shelf reads like five different products. */
const SPECS: Record<string, PackSpec> = {
  "grid-bot": { shape: "box", size: [208, 372, 34, 222, 410, 37, 18], stretch: 84 },
  "discipline-calendar": { shape: "box", size: [226, 336, 35, 236, 336, 37, 17], stretch: 92 },
  clipper: { shape: "pouch", size: [204, 384, 46, 200, 392, 46, 17], stretch: 74 },
  "telegram-alerts": { shape: "can", size: [214, 372, 37, 210, 366, 37, 16.5], stretch: 80 },
  "funding-rate-radar": { shape: "box", size: [232, 356, 34, 240, 372, 36, 18], stretch: 78 },
};

const SHAPES: Record<Shape, { className: string; style?: CSSProperties }> = {
  box: { className: "px-[15px] pt-[18px] pb-3.5" },
  pouch: {
    className: "px-[15px] pt-[30px] pb-3.5",
    style: {
      clipPath: `polygon(${Array.from({ length: 17 }, (_, i) => `${(i * 100) / 16}% ${i % 2 ? 0 : 8}px`).join(", ")}, 100% 100%, 0 100%)`,
    },
  },
  can: { className: "px-4 pt-9 pb-[22px]", style: { borderRadius: "50% / 24px" } },
};

function TurnIcon() {
  return (
    <svg viewBox="0 0 20 20" aria-hidden className="size-5 shrink-0">
      <path d="M16 7.500A7 7 0 1 0 17 11" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M17.500 2.500v6h-6z" fill="currentColor" />
    </svg>
  );
}

function Pack({ project }: { project: Project }) {
  const [turned, setTurned] = useState(false);
  const { shape, size, stretch } = SPECS[project.slug] ?? DEFAULT_SPEC;
  const [w, h, fs, lw, lh, lfs, back] = size;
  const { className, style } = SHAPES[shape];
  const demo = resolveProjectLiveHref(project.slug, project.links.live);

  const face = cn("pack-face text-ink", PACK_BG[project.pack], className);
  const lid: ReactNode =
    shape === "can" ? (
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-6 rounded-[50%]"
        style={{ background: PACK_SIDE[project.pack] }}
      />
    ) : null;
  const vars = {
    "--w": `${w}px`,
    "--h": `${h}px`,
    "--fs": `${fs}px`,
    "--lw": `${lw}px`,
    "--lh": `${lh}px`,
    "--lfs": `${lfs}px`,
  } as CSSProperties;

  return (
    <div className="pack" style={vars}>
      {turned ? (
        <div className={face} style={style}>
          {lid}
          <div className="leading-[1.25]" style={{ fontSize: back }}>
            <strong className="display block text-lg leading-tight font-stretch-100%">Problem</strong>
            {project.solves}
            <strong className="display mt-2.5 block text-lg leading-tight font-stretch-100%">My call</strong>
            {project.decision}
          </div>
          <div className="flex items-center justify-between gap-1.5">
            {demo ? (
              <ButtonLink
                href={demo}
                asset
                autoFocus
                className="min-h-11 px-3.5 text-[1.0625rem]"
                aria-label={`${project.title}: open the ${project.status === "live" ? "live page" : "demo"}`}
              >
                {project.status === "live" ? "Open live" : "Open demo"}
              </ButtonLink>
            ) : null}
            <button
              type="button"
              onClick={() => setTurned(false)}
              aria-label={`${project.title}: turn the pack back`}
              className="flex size-11 cursor-pointer items-center justify-center"
            >
              <TurnIcon />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setTurned(true)}
          aria-label={`${project.title}: turn the pack around to read why I built it`}
          className={cn(face, "cursor-pointer")}
          style={style}
        >
          {lid}
          <span className="pack-name display" style={{ fontStretch: `${stretch}%` }}>
            {packTitle(project.title).map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </span>
          <span className="block">{PACK_ART[project.slug]}</span>
          <span className="flex items-center justify-between text-[1.0625rem] font-bold">
            Why I built it
            <TurnIcon />
          </span>
        </button>
      )}
      {shape === "box" ? (
        <span aria-hidden className="pack-side" style={{ background: PACK_SIDE[project.pack] }} />
      ) : null}
    </div>
  );
}

export function Shelf({ projects }: { projects: readonly Project[] }) {
  return (
    <section aria-label="Five tools on a shelf" className="mt-6.5 lg:mt-7.5">
      {/* Sideways scroll on phones: the packs keep their size and the next one peeks in. */}
      <div className="shelf-row snap-x snap-proximity scroll-pl-5 overflow-x-auto">
        <ul className="mx-auto flex w-max items-end gap-4 px-5 pt-2.5 pb-[13px] lg:w-full lg:max-w-[90rem] lg:min-w-[80rem] lg:justify-between lg:gap-3 lg:px-20 lg:max-xl:px-6">
          {projects.map((project) => (
            <li key={project.slug} className="flex shrink-0 snap-start flex-col items-start gap-3">
              <Pack project={project} />
              <StatusTag project={project} className="h-14 justify-center bg-white" />
            </li>
          ))}
        </ul>
      </div>
      <div aria-hidden className="bg-deep h-3.5 lg:h-5" />
    </section>
  );
}
