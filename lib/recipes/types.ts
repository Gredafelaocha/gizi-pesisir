import type { z } from "zod";

import type {
  AgeGroupSchema,
  RecipeSchema,
  RecipeSeedDataSchema,
} from "@/lib/recipes/recipe-schema";

export type Recipe = z.infer<typeof RecipeSchema>;
export type AgeGroup = z.infer<typeof AgeGroupSchema>;
export type RecipeSeedData = z.infer<typeof RecipeSeedDataSchema>;
