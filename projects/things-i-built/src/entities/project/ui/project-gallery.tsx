"use client";

import { useRef, useState } from "react";

import { withBasePath } from "@/shared/lib";

type GalleryItem = { src: string; alt: string; caption: string };

/** Images with captions. Clicking one opens it larger in a native dialog (Esc, the close button or a click outside closes it). */
export function ProjectGallery({ title, items }: { title: string; items: readonly GalleryItem[] }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryItem | null>(null);

  function open(item: GalleryItem) {
    setActive(item);
    dialogRef.current?.showModal();
  }

  return (
    <section aria-labelledby="gallery-title" className="mt-10">
      <h2 id="gallery-title" className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-3 grid gap-6 md:grid-cols-2">
        {items.map((item) => (
          <figure key={item.src} className="m-0">
            <button
              type="button"
              onClick={() => open(item)}
              aria-haspopup="dialog"
              aria-label={`Enlarge image: ${item.alt}`}
              className="border-border bg-card block aspect-[8/5] w-full cursor-zoom-in overflow-hidden rounded-2xl border"
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as-is */}
              <img
                src={withBasePath(item.src)}
                alt=""
                width={1280}
                height={800}
                loading="lazy"
                decoding="async"
                className="size-full object-cover object-top"
              />
            </button>
            <figcaption className="text-muted mt-3 text-sm leading-relaxed">
              {item.caption} <span className="text-muted/80">Click to enlarge.</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        aria-label={active ? active.alt : "Enlarged image"}
        onClose={() => setActive(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        className="bg-card text-fg border-border m-auto max-h-[94vh] max-w-[96vw] overflow-auto rounded-2xl border p-3 backdrop:bg-black/75"
      >
        {active ? (
          <div className="grid gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as-is */}
            <img src={withBasePath(active.src)} alt={active.alt} className="h-auto max-h-[78vh] w-auto max-w-full rounded-lg" />
            <p className="text-muted max-w-3xl text-sm leading-relaxed">{active.caption}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="border-border hover:bg-card min-h-11 rounded-full border px-5 py-2 text-sm font-medium"
              >
                Close
              </button>
              <a
                href={withBasePath(active.src)}
                target="_blank"
                rel="noopener"
                className="text-muted hover:text-fg self-center text-sm underline underline-offset-4"
              >
                Open full size in a new tab
              </a>
            </div>
          </div>
        ) : null}
      </dialog>
    </section>
  );
}
