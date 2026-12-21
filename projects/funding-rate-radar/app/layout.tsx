import type { Metadata, Viewport } from "next";
import { QueryProvider } from "@/app/query-provider";
import { NextOnShelf, PortfolioTopBar } from "@/widgets/portfolio-chrome";
import { PORTFOLIO_HOME } from "@/shared/config";
import "./globals.css";

export const metadata: Metadata = {
  title: "Funding Rate Radar",
  description: "Compares perpetual funding rates across Binance, Bybit, OKX and Hyperliquid and ranks spreads by net profit after fees.",
  icons: { icon: `${PORTFOLIO_HOME}favicon.svg` },
  openGraph: {
    title: "Funding Rate Radar",
    description: "Funding spreads across four exchanges, ranked by net profit after fees.",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#0b5d3f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href={`${PORTFOLIO_HOME}demo-kit/fonts/anybody.woff2`} as="font" type="font/woff2" crossOrigin="anonymous" />
        {/* One stylesheet shared by all five demos. */}
        <link rel="stylesheet" href={`${PORTFOLIO_HOME}demo-kit/shelf.css`} />
      </head>
      <body className="sh">
        <PortfolioTopBar />
        <QueryProvider>
          <main>{children}</main>
        </QueryProvider>
        <NextOnShelf />
      </body>
    </html>
  );
}
