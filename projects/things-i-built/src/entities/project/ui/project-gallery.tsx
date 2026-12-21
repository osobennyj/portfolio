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
    <section aria-labelledby="gallery-title" className="mt-12 lg:mt-16">
      <h2 id="gallery-title" className="display text-[1.875rem] leading-[1.05] lg:text-[2.125rem]">
        {title}
      </h2>
      <div className="mt-3 grid gap-6 lg:grid-cols-2">
        {items.map((item) => (
          <figure key={item.src} className="m-0">
            <button
              type="button"
              onClick={() => open(item)}
              aria-haspopup="dialog"
              aria-label={`Enlarge image: ${item.alt}`}
              className="border-ink block aspect-[8/5] w-full cursor-zoom-in overflow-hidden border-5 bg-white"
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
            <figcaption className="mt-3 leading-snug">{item.caption} Click to enlarge.</figcaption>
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
        className="text-ink border-ink m-auto max-h-[94vh] max-w-[96vw] overflow-auto border-5 bg-white p-3 backdrop:bg-[#06291d]/85"
      >
        {active ? (
          <div className="grid gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element -- static export serves images as-is */}
            <img src={withBasePath(active.src)} alt={active.alt} className="h-auto max-h-[78vh] w-auto max-w-full" />
            <p className="max-w-3xl leading-snug">{active.caption}</p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="bg-ink min-h-12 cursor-pointer px-5 font-bold text-white"
              >
                Close
              </button>
              <a
                href={withBasePath(active.src)}
                target="_blank"
                rel="noopener"
                className="self-center font-bold underline underline-offset-4"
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
