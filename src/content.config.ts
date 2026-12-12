import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const reports = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reports' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    description: z.string(),
    section: z.string(),
    sectionName: z.string(),
    date: z.string(),
    author: z.string().default('asanshi'),
    tags: z.array(z.string()),
    targets: z.string(),
    methodologySummary: z.string(),
    readingMinutes: z.number(),
    wordCount: z.number(),
    copyright: z.string(),
    featured: z.boolean().default(false),
    metrics: z
      .array(
        z.object({
          value: z.string(),
          label: z.string(),
          detail: z.string(),
        })
      )
      .optional(),
  }),
});

export const collections = { reports };
