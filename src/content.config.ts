import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const experiencesCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/experiences' }),
  schema: z.object({
    company: z.string(),
    position: z.string(),
    period: z.string(),
    order: z.number(),
    technologies: z.array(z.string()),
  }),
});

const projectsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    image: z.string().optional(),
    technologies: z.array(z.string()),
    liveUrl: z.string().optional(),
    githubUrl: z.string().optional(),
    order: z.number(),
  }),
});

const skillsCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/skills' }),
  schema: z.object({
    category: z.string(),
    order: z.number(),
    items: z.array(z.object({
      name: z.string()
    })),
  }),
});

const aboutCollection = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/content/about' }),
  schema: z.object({
    title: z.string(),
    hook: z.string(),
    intro: z.string(),
    experience: z.string(),
    clientTypes: z.array(z.object({
      title: z.string(),
      icon: z.string(),
      description: z.string()
    })),
    services: z.array(z.object({
      title: z.string(),
      description: z.string()
    })),
    cta: z.object({
      text: z.string(),
      stack: z.string(),
      question: z.string()
    })
  })
});

export const collections = {
  experiences: experiencesCollection,
  projects: projectsCollection,
  skills: skillsCollection,
  about: aboutCollection,
};
