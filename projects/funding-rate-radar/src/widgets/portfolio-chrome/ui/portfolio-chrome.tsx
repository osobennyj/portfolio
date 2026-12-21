import { PORTFOLIO_HOME } from "@/shared/config";

/** Same top bar and closing link as on the other four demos. Styles: /demo-kit/shelf.css. */
export function PortfolioTopBar() {
  return (
    <header className="sh-top">
      <a href={`${PORTFOLIO_HOME}#projects`}>
        <svg viewBox="0 0 20 20" aria-hidden>
          <path d="M17 10H4M9.5 4.5L4 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        </svg>
        All five tools
      </a>
      <a href={`${PORTFOLIO_HOME}projects/funding-rate-radar/`}>Case study</a>
    </header>
  );
}

export function NextOnShelf() {
  return (
    <a className="sh-next lemon" href={`${PORTFOLIO_HOME}demos/grid-bot/`}>
      <span>
        Next on the shelf<span className="d">Perpetual Grid Bot</span>
      </span>
      <svg viewBox="0 0 20 20" aria-hidden>
        <path d="M3 10h13M10.5 4.5L16 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      </svg>
    </a>
  );
}
