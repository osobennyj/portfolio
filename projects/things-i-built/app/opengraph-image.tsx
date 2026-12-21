import { siteConfig } from "@/shared/config";

export const dynamic = "force-static";
import { ogImageContentType, ogImageSize, renderOgImage } from "@/shared/seo";

export const alt = siteConfig.title;
export const size = ogImageSize;
export const contentType = ogImageContentType;

export default function Image() {
  return renderOgImage({ title: "Here are some facts about me and things I have built." });
}
