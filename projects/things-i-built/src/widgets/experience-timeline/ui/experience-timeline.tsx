import { experience, type ExperienceItem } from "@/entities/experience-item";
import { Container, FigureText, MobileDisclosure } from "@/shared/ui";

const facts = [
  { value: "Arkham", label: "CIS community manager since 2023", stretch: "font-stretch-92%" },
  { value: "$70k+/yr", label: "est. savings from P&G optimization projects", stretch: "font-stretch-80%" },
  { value: "5 tools", label: "built for my own work, no sign‑in", stretch: "font-stretch-100%" },
] as const;

/** The three milestones as a nutrition label. */
function FactsLabel() {
  return (
    <div className="border-ink border-5 bg-white px-4.5 pt-3.5 pb-2 lg:border-6 lg:px-7 lg:pt-6 lg:pb-6.5 xl:flex xl:gap-6">
      <div className="lg:flex lg:items-end lg:justify-between lg:pb-5 xl:block xl:shrink-0 xl:pr-3 xl:pb-0">
        <h2 className="display text-[3.625rem] leading-[.95] font-stretch-104% lg:text-[clamp(3.5rem,5.3vw,4.75rem)]">
          Facts
        </h2>
        <p className="mt-1 mb-3 font-semibold lg:mt-1.5 lg:mb-0">About Bohdan Maistrenko</p>
        <div aria-hidden className="bg-ink mb-[5px] h-3.5 lg:hidden" />
      </div>
      <dl className="lg:flex lg:gap-6 xl:flex-1">
        {facts.map((fact) => (
          <div
            key={fact.value}
            className="border-ink border-t-3 pt-3 pb-3.5 lg:flex-1 lg:border-t-0 lg:border-l-3 lg:py-1 lg:pl-6 lg:max-xl:first:border-l-0 lg:max-xl:first:pl-0"
          >
            <dt
              className={`display ${fact.stretch} text-[2.875rem] leading-[.95] whitespace-nowrap lg:text-[clamp(2.5rem,4.1vw,3.75rem)]`}
            >
              <FigureText>{fact.value}</FigureText>
            </dt>
            <dd className="mt-1.5 leading-[1.3] font-semibold text-balance">{fact.label}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function Entry({ item }: { item: ExperienceItem }) {
  return (
    <MobileDisclosure
      defaultOpen={item.id === "arkham"}
      className="border-ink border-t-5 lg:border-t-6 lg:pt-4"
      summary={
        <span className="py-3.5">
          <span className="display block text-[1.375rem] leading-[1.1]">{item.role}</span>
          <span className="mt-1.5 block text-[1.0625rem] leading-[1.3] font-semibold">
            {item.organization}, {item.period}
          </span>
        </span>
      }
      heading={
        <>
          <h3 className="display text-[1.6875rem] leading-[1.1] font-stretch-96%">{item.role}</h3>
          <p className="mt-1.5 flex justify-between gap-5 font-bold">
            <span>{item.organization}</span>
            <span className="whitespace-nowrap">{item.period}</span>
          </p>
        </>
      }
      bodyClassName="pb-5.5 lg:pt-2.5 lg:pb-0"
    >
      <p>{item.summary}</p>
      <ul className="mt-2.5 grid list-disc gap-1.5 pl-5">
        {item.highlights.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </MobileDisclosure>
  );
}

export function ExperienceTimeline() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="bg-pink">
      <Container className="pt-12 pb-13 lg:pt-22 lg:pb-24">
        <FactsLabel />
        <h2
          id="experience-title"
          className="display mt-13 mb-6 text-[clamp(2.3125rem,4.45vw,4rem)] leading-[1.02] text-balance lg:mt-21 lg:mb-10"
        >
          From process engineering to crypto
        </h2>
        <div className="grid lg:grid-cols-2 lg:gap-x-16 lg:gap-y-13">
          {experience.map((item) => (
            <Entry key={item.id} item={item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
