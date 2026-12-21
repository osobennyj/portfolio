import { z } from "zod";

export const PROJECT_TAGS = ["Research", "Trading", "Bots", "AI", "DeFi"] as const;
export const PROJECT_STATUSES = ["live", "demo", "beta", "in-progress"] as const;
export const PROJECT_PACKS = ["lemon", "white", "pink", "sky", "tomato"] as const;

const publicAssetPath = z
  .string()
  .regex(
    /^\/[\w\-./]+\.(png|jpe?g|webp|gif|avif|svg)$/,
    "must be an image path inside /public, e.g. /projects/x/screen.png",
  );

export const projectFrontmatterSchema = z
  .object({
    title: z.string().min(2).max(60),
    tagline: z.string().min(10).max(140),
    description: z.string().min(30).max(220),
    status: z.enum(PROJECT_STATUSES),
    tags: z.array(z.enum(PROJECT_TAGS)).min(1).max(3),
    stack: z.array(z.string().min(1)).min(1).max(6),
    solves: z.string().min(10).max(140).optional(),
    decision: z.string().min(10).max(160).optional(),
    role: z.string().min(3).default("Product, architecture, AI-assisted implementation"),
    links: z.object({ live: z.url().optional(), github: z.url().optional() }).strict().default({}),
    gallery: z
      .array(z.object({ src: publicAssetPath, alt: z.string().min(5), caption: z.string().min(5) }).strict())
      .max(4)
      .optional(),
    galleryTitle: z.string().min(3).max(40).optional(),
    /** Colour of the pack on the shelf, the project panel and the page header. */
    pack: z.enum(PROJECT_PACKS).default("white"),
    /** Short line under "Live" or "Demo": what the visitor is looking at. */
    label: z.string().min(3).max(30),
    /** The honest line on the project label: real, sample or invented data. */
    contains: z.string().min(5).max(90),
    featured: z.boolean().default(true),
    order: z.number().int().default(100),
    date: z.coerce.date(),
  })
  .strict();
