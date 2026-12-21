import { siteConfig } from "@/shared/config";
import { Container } from "@/shared/ui";

export function SiteFooter() {
  return (
    <footer className="bg-green text-white">
      <Container className="pt-6 pb-7 lg:pb-10">
        <div className="border-moss flex flex-wrap justify-between gap-x-8 gap-y-1 border-t-2 pt-4.5 text-base">
          <p>
            © {new Date().getFullYear()} {siteConfig.name}. Code written with AI coding assistants.
          </p>
          <p>Nothing on this site is investment advice.</p>
        </div>
      </Container>
    </footer>
  );
}
