import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { cn, isExternalUrl, withBasePath } from "@/shared/lib";

type Variant = "ink" | "lemon" | "pink" | "white" | "text";

const variants: Record<Variant, string> = {
  ink: "bg-ink text-white px-5.5 hover:bg-green",
  lemon: "bg-lemon text-ink px-6 hover:bg-white",
  pink: "bg-pink text-ink px-5 hover:bg-lemon",
  white: "bg-white text-ink px-5.5 hover:bg-lemon",
  text: "px-1.5 underline underline-offset-4 hover:decoration-[3px]",
};

export function buttonStyles({ variant = "ink", className }: { variant?: Variant; className?: string } = {}): string {
  return cn(
    "inline-flex min-h-12 items-center justify-center text-lg font-bold transition-colors duration-150",
    variants[variant],
    className,
  );
}

interface ButtonLinkProps extends Omit<ComponentProps<"a">, "href"> {
  href: string;
  variant?: Variant;
  /** Static file in /public (a PDF) or a page outside this app (a demo): a plain anchor with the base path applied. */
  asset?: boolean;
  children: ReactNode;
}

export function ButtonLink({ href, variant, asset, className, children, ...rest }: ButtonLinkProps) {
  const classes = buttonStyles({ variant, className });

  if (isExternalUrl(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }
  if (asset || href.startsWith("mailto:")) {
    return (
      <a href={withBasePath(href)} className={classes} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
