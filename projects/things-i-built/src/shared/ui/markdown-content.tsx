"use client";

import { useEffect, useRef } from "react";

import { cn } from "@/shared/lib";

const MERMAID_SELECTOR = "pre[data-mermaid], pre:has(> code.language-mermaid)";

/** Renders trusted, build-time generated HTML; Mermaid is loaded lazily only when a diagram is present. */
export function MarkdownContent({ html, className }: { html: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const blocks = Array.from(ref.current?.querySelectorAll<HTMLPreElement>(MERMAID_SELECTOR) ?? []);
    if (blocks.length === 0) return;

    let cancelled = false;
    for (const pre of blocks) pre.dataset.mermaid ??= pre.textContent ?? "";
    void import("mermaid")
      .then(async ({ default: mermaid }) => {
        // Mermaid measures label text when it draws. If the web font is not loaded yet the boxes come out too small and the labels are cut off.
        await document.fonts.ready;
        // Mermaid measures labels in a hidden box outside the page. The measured font must be the one the diagram is
        // shown in, or letters overflow their box and get cut off.
        const fontFamily = getComputedStyle(document.body).fontFamily;
        mermaid.initialize({
          startOnLoad: false,
          securityLevel: "strict",
          theme: "base",
          look: "classic",
          themeVariables: {
            fontFamily,
            fontSize: "18px",
            primaryColor: "#ffe04a",
            primaryBorderColor: "#06291d",
            primaryTextColor: "#06291d",
            lineColor: "#06291d",
            textColor: "#06291d",
            useGradient: false,
            dropShadow: "none",
          },
          fontFamily,
          flowchart: { htmlLabels: true, wrappingWidth: 220, padding: 12, nodeSpacing: 24, rankSpacing: 28 },
        });
        for (const [index, pre] of blocks.entries()) {
          if (cancelled) return;
          const source = pre.dataset.mermaid ?? pre.textContent ?? "";
          pre.dataset.mermaid = source;
          try {
            const { svg } = await mermaid.render(`diagram-${index}-${Date.now()}`, source);
            if (cancelled) return;
            pre.setAttribute("role", "img");
            pre.setAttribute("aria-label", "Architecture diagram");
            pre.classList.add("mermaid-rendered");
            pre.innerHTML = svg;
            // Keep the text readable: below this width the diagram scrolls sideways instead of shrinking.
            const width = Number(pre.querySelector("svg")?.getAttribute("viewBox")?.split(" ")[2]);
            if (width > 0) pre.style.setProperty("--diagram-min", `${Math.round(width * 0.8)}px`);
            pre.tabIndex = 0;
          } catch {
            // Keep the readable source if the diagram cannot be drawn.
            pre.classList.add("mermaid-failed");
          }
        }
      })
      .catch(() => {
        for (const pre of blocks) pre.classList.add("mermaid-failed");
      });
    return () => {
      cancelled = true;
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className={cn("prose-content", className)}
      // HTML comes from repository-owned markdown rendered at build time.
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
