import { file, glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";
import { productSchema } from "./schemas/product-schema";
import { productLoader } from "./loaders/product-loader";

const services = defineCollection({
  loader: file("./src/content/services.json"),
  schema: z.object({
    id: z.string(),
    name: z.string().max(100),
    summary: z.string(),
    price: z.number(),
    active: z.boolean(),
  }),
});

const people = defineCollection({
  loader: glob({
    base: "./src/content/people",
    pattern: "**/*.md",
  }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      image: image(),
    }),
});

const url = "http://localhost:3000/products";
const products = defineCollection({
  loader: productLoader({ url }),
  // loader: async () => {
  //   const response = await fetch(url);
  //   if (!response.ok) {
  //     throw new Error(`Failed to fetch products from ${url}`);
  //   }
  //   const data = await response.json();
  //   return data;
  // },
  // schema: productSchema.transform((product) => ({
  //   ...product,
  //   date: new Date(product.dateAvailable),
  // })),
});

export const collections = {
  services,
  people,
  products,
};
