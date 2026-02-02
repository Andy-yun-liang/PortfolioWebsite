import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";


const blog = defineCollection({
  loader: glob({pattern : './src/content/posts/**/*.md'}),
  // type: "content", // This is what enables the .render() method
  schema: ({ image }) =>
  
  z.object({
    title: z.string(),
    pubDate: z.date(),
    description: z.string(),
    image: z.object({
      url: image(),
      alt: z.string().optional()
    }).optional(),
    tags: z.array(z.string()),
    isPublish: z.boolean()
  }),
});

export const collections = { posts: blog };
