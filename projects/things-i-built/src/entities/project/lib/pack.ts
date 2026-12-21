import type { ProjectPack } from "../model/types";

export const PACK_BG: Record<ProjectPack, string> = {
  lemon: "bg-lemon",
  white: "bg-white",
  pink: "bg-pink",
  sky: "bg-sky",
  tomato: "bg-tomato",
};

/** Shaded side of a box, or the lid of a can. */
export const PACK_SIDE: Record<ProjectPack, string> = {
  lemon: "#d9b800",
  white: "#c9d8d0",
  pink: "#e283ac",
  sky: "#5db4e6",
  tomato: "#c93a20",
};

/** "Funding Rate Radar" → ["Funding", "Rate Radar"]: packs and big titles break after the first word. */
export function packTitle(title: string): string[] {
  const [first = title, ...rest] = title.split(" ");
  return rest.length > 0 ? [first, rest.join(" ")] : [first];
}
