import { siteConfig } from "@/shared/config";
import { ButtonLink, Container } from "@/shared/ui";

const channels = [
  { href: siteConfig.contacts.telegram, label: "Telegram" },
  { href: siteConfig.contacts.linkedin, label: "LinkedIn" },
  { href: siteConfig.contacts.github, label: "GitHub" },
] as const;

export function ContactBlock() {
  const { email } = siteConfig.contacts;

  return (
    <section id="contact" aria-labelledby="contact-title" className="bg-green text-white">
      <Container className="pt-14 pb-12 lg:pt-26 lg:pb-22">
        <h2
          id="contact-title"
          className="display text-pink text-[clamp(3.25rem,7.8vw,7rem)] leading-[.92] font-stretch-104%"
        >
          Happy to connect.
        </h2>
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-9">
          <ButtonLink
            href={`mailto:${email}`}
            variant="lemon"
            className="w-full sm:w-auto lg:min-h-14.5 lg:px-7.5 lg:text-[1.3125rem]"
          >
            {email}
          </ButtonLink>
          <ul className="-ml-1.5 flex gap-5 lg:ml-0">
            {channels.map(({ href, label }) => (
              <li key={label}>
                <ButtonLink href={href} variant="text" aria-label={`${label} (opens in a new tab)`}>
                  {label}
                </ButtonLink>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
