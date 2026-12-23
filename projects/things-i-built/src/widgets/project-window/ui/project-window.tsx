import { readGridSnapshot } from "../model/read-snapshot";
import { CalendarWindow, ClipperWindow, RadarWindow, TelegramWindow } from "./sample-windows";
import { GridWindow } from "./grid-window";

/** A piece of the demo itself, shown on the project panel and the case study. */
export function ProjectWindow({ slug, wide }: { slug: string; wide?: boolean }) {
  switch (slug) {
    case "grid-bot":
      return <GridWindow initial={readGridSnapshot()} wide={wide} />;
    case "discipline-calendar":
      return <CalendarWindow />;
    case "clipper":
      return <ClipperWindow />;
    case "telegram-alerts":
      return <TelegramWindow />;
    case "funding-rate-radar":
      return <RadarWindow />;
    default:
      return null;
  }
}
