"use client";

import type { ProjectTag } from "@/entities/project";
import { cn } from "@/shared/lib";

import { ALL_TAGS, type TagFilterValue } from "../model/filter";

interface TagFilterProps {
  tags: readonly ProjectTag[];
  value: TagFilterValue;
  counts: Record<TagFilterValue, number>;
  onChange: (tag: TagFilterValue) => void;
}

export function TagFilter({ tags, value, counts, onChange }: TagFilterProps) {
  const options: TagFilterValue[] = [ALL_TAGS, ...tags];

  return (
    <div role="group" aria-label="Filter projects by tag" className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = option === value;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={cn(
              "border-pink inline-flex min-h-12 cursor-pointer items-center gap-2 border-3 px-4 text-lg font-bold",
              active ? "bg-pink text-ink" : "text-pink hover:bg-deep",
            )}
          >
            {option === ALL_TAGS ? "All" : option}
            <span className="font-medium">{counts[option]}</span>
          </button>
        );
      })}
    </div>
  );
}
