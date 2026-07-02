import { defineCollection, z } from "astro:content";

const experience = defineCollection({
  type: "content",
  schema: z.object({
    role: z.string(),
    company: z.string(),
    period: z.string(),
    location: z.string().optional(),
    summary: z.string().optional(),
    order: z.number().default(0)
  })
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    period: z.string(),
    role: z.string(),
    domain: z.string(),
    summary: z.string(),
    highlights: z.array(z.string()).default([]),
    stack: z.array(z.string()).default([]),
    order: z.number().default(0)
  })
});

const writing = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.string(),
    summary: z.string().optional(),
    link: z.string().optional()
  })
});

const speaking = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    venue: z.string(),
    date: z.string(),
    summary: z.string().optional()
  })
});

export const collections = { experience, projects, writing, speaking };
