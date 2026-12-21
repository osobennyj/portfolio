"use client";

import { type ReactNode, useId, useState } from "react";

import { cn } from "@/shared/lib";

import { PlusMinus } from "./plus-minus";

interface MobileDisclosureProps {
  /** Title inside the tap target on small screens. */
  summary: ReactNode;
  /** Title on large screens, where everything is open. */
  heading: ReactNode;
  defaultOpen?: boolean;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}

/** An accordion row below 1024 px. From there up the content is always visible and the button is gone. */
export function MobileDisclosure({
  summary,
  heading,
  defaultOpen = false,
  className,
  bodyClassName,
  children,
}: MobileDisclosureProps) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();

  return (
    <div className={className}>
      <h3 className="lg:hidden">
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="flex w-full cursor-pointer items-center justify-between gap-4 text-left"
        >
          {summary}
          <PlusMinus open={open} />
        </button>
      </h3>
      <div className="hidden lg:block">{heading}</div>
      <div id={id} className={cn(bodyClassName, !open && "max-lg:hidden")}>
        {children}
      </div>
    </div>
  );
}
