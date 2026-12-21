import type { Project } from "../model/types";

/** The "nutrition label" of a project: problem, my call, ingredients, contents. */
export function ProjectLabel({ project }: { project: Project }) {
  const rows: [string, string | undefined][] = [
    ["Problem", project.solves],
    ["My call", project.decision],
    ["Ingredients", project.stack.join(", ")],
    ["Contains", project.contains],
  ];
  return (
    <dl className="leading-snug">
      {rows.map(([term, text]) =>
        text ? (
          <div key={term} className="border-ink border-t-2 py-2.5">
            <dt className="inline font-bold">{term}: </dt>
            <dd className="inline">{text}</dd>
          </div>
        ) : null,
      )}
    </dl>
  );
}
