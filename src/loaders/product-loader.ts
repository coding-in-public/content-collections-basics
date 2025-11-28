import { productSchema, type Product } from "@/schemas/product-schema";
import type { Loader } from "astro/loaders";

export function productLoader(options: { url: string }): Loader {
  return {
    name: "product-loader",
    // Called when updating the collection.
    load: async ({ store, parseData }): Promise<void> => {
      // Load data and update the store
      const response = await fetch(options.url);
      if (!response.ok) {
        throw new Error(`Failed to fetch posts: ${response.statusText}`);
      }
      const products = await response.json();
      store.clear();
      // Transform and return the data as needed
      for (const product of products as Product[]) {
        const id = product.id;
        const data = await parseData({
          id,
          data: product,
        });
        store.set({ id, data });
      }
    },
    // Optionally, define the schema of an entry.
    // It will be overridden by user-defined schema on content.config.ts.
    schema: productSchema.transform((product) => ({
      ...product,
      date: new Date(product.dateAvailable),
    })),
  };
}
