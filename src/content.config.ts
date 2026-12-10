import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const insights = defineCollection({
  loader: glob({ base: './src/content/insights', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    // Optional 1200x630 social preview in public/, e.g. '/insights/slug.jpg'.
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { insights };
