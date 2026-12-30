import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const blog = defineCollection({
    loader: glob({
        base: "./src/content/blog",
        pattern: "**/*.md",
    }),
    schema: z.object({
        title: z.string().trim().min(1),
        pubDate: z.union([z.date(), z.iso.date()]).pipe(z.coerce.date()),
    }),
});

export const collections = { blog };