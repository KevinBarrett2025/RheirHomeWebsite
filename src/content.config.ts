import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const image = z.object({
  src: z.string(),
  alt: z.string().default(''),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    location: z.string(),
    summary: z.string(),
    heroImage: image,
    gallery: z.array(image),
    legacyAliases: z.array(z.string()).default([]),
    beforeRoute: z.string().optional(),
    prev: z.string().optional(),
    next: z.string().optional(),
  }),
});

const recipes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/recipes' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    heroImage: image,
    secondaryImage: image.optional(),
    ingredients: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
    steps: z.array(z.object({ title: z.string(), items: z.array(z.string()) })),
    relatedPosts: z.array(z.string()).default([]),
    legacyAliases: z.array(z.string()).default([]),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    date: z.coerce.date(),
    category: z.string(),
    tags: z.array(z.string()),
    excerpt: z.string(),
    heroImage: image.optional(),
    videoIds: z.array(z.string()).default([]),
    legacyAliases: z.array(z.string()).default([]),
  }),
});

export const collections = { projects, recipes, posts };
