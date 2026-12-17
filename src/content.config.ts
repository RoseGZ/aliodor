import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  level: z.enum(['beginner', 'intermediate', 'advanced']).optional(),
  tags: z.array(z.string()).default([]),
  // Only needed where the section has no fixed side (blog, work).
  side: z.enum(['day', 'night']).optional(),
  draft: z.boolean().default(false),
});

const make = (name: string) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${name}` }),
    schema,
  });

export const collections = {
  guides: make('guides'),
  learn: make('learn'),
  labs: make('labs'),
  blog: make('blog'),
  work: make('work'),
};
