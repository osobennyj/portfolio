import type { ReactNode } from "react";

import { cn } from "@/shared/lib";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-[90rem] px-5 lg:px-20", className)}>{children}</div>;
}
