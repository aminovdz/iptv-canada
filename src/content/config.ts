import { defineCollection, z } from 'astro:content';

const guides = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    heroImage: z.string().optional(),
    heroImageAlt: z.string().optional(),
    category: z.string().default('Streaming Guide'),
    author: z.string().default('IPTV Canada Technical Team'),
    authorRole: z.string().optional(),
    readTime: z.string().optional(),
    language: z.enum(['en', 'fr']).default('en'),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    keyTakeaways: z.array(z.string()).optional(),
    faq: z.array(z.object({
      question: z.string(),
      answer: z.string(),
    })).optional(),
  }),
});

export const collections = { guides };
