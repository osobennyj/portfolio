import { cn } from "@/shared/lib";

import type { Project } from "../model/types";

const STATUS_LABEL: Record<Project["status"], string> = {
  live: "Live",
  demo: "Demo",
  beta: "Beta",
  "in-progress": "Building now",
};

/** Price tag on the shelf: a filled dot means live data, an empty one means a demo. */
export function StatusTag({
  project,
  className,
}: {
  project: Pick<Project, "status" | "label" | "pack">;
  className?: string;
}) {
  const live = project.status === "live";
  return (
    <p
      className={cn(
        "text-ink inline-flex flex-col px-3 pt-1.5 pb-2 text-left",
        project.pack === "white" ? "bg-mint" : "bg-white",
        className,
      )}
    >
      <span className="display flex items-center gap-2 text-[1.1875rem] leading-tight">
        <span
          aria-hidden
          className={cn("border-green size-[11px] shrink-0 rounded-full border-[2.5px]", live && "bg-green")}
        />
        {STATUS_LABEL[project.status]}
      </span>
      <span className="mt-0.5 text-base leading-tight whitespace-nowrap">{project.label}</span>
    </p>
  );
}
