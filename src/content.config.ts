import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

const aktuelles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/aktuelles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      // Set to show a donation box with this bank transfer reference.
      // SEPA allows one line of at most 140 characters as transfer reference.
      donationReference: z
        .string()
        .trim()
        .min(1)
        .max(140)
        .regex(/^[^\r\n]+$/)
        .optional(),
      cover: z.object({ src: image(), alt: z.string().min(1) }).optional(),
    }),
});

export const collections = { aktuelles };
