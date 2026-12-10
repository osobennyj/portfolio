const portfolioHome =
  process.env.NEXT_PUBLIC_PORTFOLIO_HOME ?? "https://osobennyj.github.io/portfolio/";

type PortfolioTopBarProps = {
  title: string;
};

export function PortfolioTopBar({ title }: PortfolioTopBarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-[100] border-b border-zinc-800 bg-zinc-950 shadow-[0_1px_0_0_rgb(255_255_255/0.06)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        <a href={portfolioHome} className="portfolio-home-link">
          Things I Built
        </a>
        <p className="truncate text-sm text-zinc-400">
          <a href={`${portfolioHome}projects/funding-rate-radar/`} className="underline underline-offset-4" aria-label={`${title}: case study`}>
            Case study
          </a>
        </p>
      </div>
    </header>
  );
}