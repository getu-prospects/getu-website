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
      // Short tag on cards and in the post header, e.g. "Mentoring".
      category: z.string().min(1),
      // Where it happened, shown next to the date.
      location: z.string().min(1).optional(),
      // The matching section on /projekte, linked at the end of the post.
      project: z
        .enum(['mentorship', 'stammtisch', 'weihnachten', 'youth'])
        .optional(),
      // Set to show a donation box with this bank transfer reference.
      // SEPA allows one line of at most 140 characters as transfer reference.
      donationReference: z
        .string()
        .trim()
        .min(1)
        .max(140)
        .regex(/^[^\r\n]+$/)
        .optional(),
      cover: z
        .object({
          src: image(),
          alt: z.string().min(1),
          // Required credit for photos we did not take ourselves.
          credit: z
            .object({
              author: z.string().min(1),
              authorUrl: z.url(),
              sourceUrl: z.url(),
            })
            .optional(),
        })
        .optional(),
      // Photos shown as a grid under the text.
      gallery: z
        .object({
          title: z.string().min(1),
          images: z
            .array(z.object({ src: image(), alt: z.string().min(1) }))
            .min(1),
        })
        .optional(),
    }),
});

export const collections = { aktuelles };
