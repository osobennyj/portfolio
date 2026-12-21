import { portfolioHome } from "@/shared/config/demo";

/** Same top bar, header and closing link as on the other four demos. Styles: /demo-kit/shelf.css. */
export function PortfolioTopBar() {
  return (
    <header className="sh-top">
      <a href={`${portfolioHome}#projects`}>
        <svg viewBox="0 0 20 20" aria-hidden>
          <path d="M17 10H4M9.5 4.5L4 10l5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
        </svg>
        All five tools
      </a>
      <a href={`${portfolioHome}projects/discipline-calendar/`}>Case study</a>
    </header>
  );
}

export function DemoIntro() {
  return (
    <section className="sh-head white">
      <h1>
        <span>Discipline</span> <span>Calendar</span>
      </h1>
      <div>
        <p className="sh-tag">
          <b>Demo</b>
          <span>sample data</span>
        </p>
        <p>
          Each day is green if every trade followed the plan and red if at least one did not. Pick a day to log trades,
          skipped setups, mood and notes.
        </p>
      </div>
    </section>
  );
}

export function NextOnShelf() {
  return (
    <a className="sh-next pink" href={`${portfolioHome}demos/clipper/`}>
      <span>
        Next on the shelf<span className="d">Clipper</span>
      </span>
      <svg viewBox="0 0 20 20" aria-hidden>
        <path d="M3 10h13M10.5 4.5L16 10l-5.5 5.5" fill="none" stroke="currentColor" strokeWidth="2.6" />
      </svg>
    </a>
  );
}
