import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('Sumit'),
    draft: z.boolean().default(false),
    newsletterIssue: z.number().optional(),
    originalSendDate: z.coerce.date().optional(),
  }),
});

export const collections = { blog };
