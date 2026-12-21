import fs from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { siteConfig } from "@/shared/config";

export const ogImageSize = { width: 1200, height: 630 };
export const ogImageContentType = "image/png";

/** Heights and colours of the packs on the link preview, the same order as on the site. */
const PACKS = [
  { width: 180, height: 250, color: "#ffe04a" },
  { width: 210, height: 200, color: "#ffffff" },
  { width: 160, height: 235, color: "#ffb3d4" },
  { width: 170, height: 210, color: "#9ad9ff" },
  { width: 210, height: 225, color: "#ff5a3c" },
];

export async function renderOgImage({ title }: { title: string }): Promise<ImageResponse> {
  const font = await fs.readFile(path.join(process.cwd(), "src/shared/seo/og-display.ttf"));
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        background: "#0b5d3f",
        fontFamily: "Display",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", padding: "48px 72px 0", flex: 1 }}>
        <div style={{ display: "flex", fontSize: 34, color: "#ffffff" }}>{siteConfig.name}</div>
        <div
          style={{
            display: "flex",
            marginTop: 14,
            fontSize: 74,
            lineHeight: 0.98,
            color: "#ffb3d4",
            letterSpacing: -1,
          }}
        >
          {title}
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", padding: "0 72px" }}>
        {PACKS.map((pack) => (
          <div
            key={pack.color}
            style={{ display: "flex", width: pack.width, height: pack.height, background: pack.color }}
          />
        ))}
      </div>
      <div style={{ display: "flex", height: 44, background: "#ffb3d4" }} />
      <div style={{ display: "flex", height: 16, background: "#074530" }} />
    </div>,
    { ...ogImageSize, fonts: [{ name: "Display", data: font, weight: 900, style: "normal" }] },
  );
}
