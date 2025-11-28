import { z } from "astro:content";

export const productSchema = z.object({
  id: z.string(),
  name: z.string(),
  price: z.number(),
  category: z.string(),
  description: z.string(),
  inStock: z.boolean(),
  dateAvailable: z.string(),
});

export type Product = z.infer<typeof productSchema>;
