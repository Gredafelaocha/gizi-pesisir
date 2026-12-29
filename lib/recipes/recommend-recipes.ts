import type { GrowthResult } from "@/lib/growth/growth-calculator";
import { recipeNutrition, recipesByAgeGroup } from "@/lib/recipes/recipes";
import type { Recipe } from "@/lib/recipes/types";

export function hasNutritionDeficit(result: GrowthResult): boolean {
  const { bmiStatus, hfa, under5 } = result;
  return (
    bmiStatus.code.endsWith("thin") ||
    hfa.severity >= 2 ||
    (under5 !== null &&
      (under5.wfa.severity >= 2 ||
        (under5.wfh?.code.endsWith("thin") ?? false)))
  );
}

export function mapAgeToRecipeGroup(ageMonths: number): string | null {
  if (ageMonths < 6) return null;
  if (ageMonths <= 8) return "6-8-bulan";
  if (ageMonths <= 11) return "9-11-bulan";
  if (ageMonths <= 23) return "12-23-bulan";
  if (ageMonths <= 60) return "2-5-tahun";
  return null;
}

export function recommendRecipes(
  result: GrowthResult,
  limit = 4,
): {
  ageGroup: string | null;
  recipes: Recipe[];
} {
  const ageGroup = mapAgeToRecipeGroup(result.ageMonths);
  if (!ageGroup) {
    return { ageGroup: null, recipes: [] };
  }

  const pool = [...(recipesByAgeGroup[ageGroup] ?? [])];
  if (pool.length === 0) {
    return { ageGroup, recipes: [] };
  }

  if (hasNutritionDeficit(result)) {
    pool.sort(
      (a, b) => recipeNutrition(b).protein - recipeNutrition(a).protein,
    );
  } else {
    // Stable general rotation keyed by age month so result feels intentional
    const offset = result.ageMonths % pool.length;
    const rotated = [...pool.slice(offset), ...pool.slice(0, offset)];
    return { ageGroup, recipes: rotated.slice(0, limit) };
  }

  return { ageGroup, recipes: pool.slice(0, limit) };
}
