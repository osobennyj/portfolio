import { ButtonLink, Container } from "@/shared/ui";

export default function NotFound() {
  return (
    <Container className="flex flex-1 flex-col justify-center py-24 text-white">
      <h1 className="display text-pink text-[clamp(2.75rem,7vw,6rem)] leading-[.95]">This shelf is empty.</h1>
      <p className="mt-5 max-w-md text-xl">There is no page at this address.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="lemon">
          Home
        </ButtonLink>
        <ButtonLink href="/projects/" variant="white">
          All projects
        </ButtonLink>
      </div>
    </Container>
  );
}
