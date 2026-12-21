import "./globals.css";

import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";

import { portfolioHome } from "@/shared/config/demo";

export const metadata: Metadata = {
  title: "Discipline Calendar",
  description: "Trading journal that colors each day by whether every trade followed the plan. Demo on sample data.",
  icons: { icon: `${portfolioHome}favicon.svg` },
};

export const viewport: Viewport = { themeColor: "#0b5d3f" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href={`${portfolioHome}demo-kit/fonts/anybody.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* One stylesheet shared by all five demos of the portfolio. */}
        <link rel="stylesheet" href={`${portfolioHome}demo-kit/shelf.css`} />
      </head>
      <body className="sh">{children}</body>
    </html>
  );
}
