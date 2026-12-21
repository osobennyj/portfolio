import { Fragment } from "react";

/** The display font draws tiny plus and minus signs, so signs are set in the text font. */
export function FigureText({ children }: { children: string }) {
  return children.split(/([+−])/).map((part, index) =>
    part === "+" || part === "−" ? (
      <span key={index} className="font-sans leading-[0] font-bold">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
