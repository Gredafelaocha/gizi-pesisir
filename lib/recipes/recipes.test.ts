import { describe, expect, it } from "vitest";

import { nutritionOf } from "@/lib/foods/composition";
import { ageGroups, recipeFoods, recipeNutrition } from "@/lib/recipes/recipes";

// Juknis PMT Lokal 2025 (Kemenkes): [min, max] kcal, protein g, fat g.
const RANGE: Record<string, [number, number][]> = {
  "6-8-bulan": [
    [175, 200],
    [3.5, 8],
    [4.4, 13],
  ],
  "9-11-bulan": [
    [175, 200],
    [3.5, 8],
    [4.4, 13],
  ],
  "12-23-bulan": [
    [225, 275],
    [4.5, 11],
    [5.6, 17.9],
  ],
  "2-5-tahun": [
    [300, 450],
    [6, 18],
    [7.5, 29.3],
  ],
  "ibu-hamil": [
    [500, 700],
    [29, 34],
    [14, 24],
  ],
};

describe("recipes", () => {
  it("computes nutrition per serving from TKPI", () => {
    const n = nutritionOf(
      [
        { food: "kembung", g: 200 },
        { food: "nasi", g: 100 },
      ],
      2,
    );
    expect(n.energy).toBeCloseTo(215);
    expect(n.protein).toBeCloseTo(22.8);
  });

  for (const group of ageGroups) {
    for (const recipe of group.recipes) {
      it(`${recipe.id} fits the Kemenkes range for its age`, () => {
        const n = recipeNutrition(recipe);
        [n.energy, n.protein, n.fat].forEach((value, i) => {
          const [min, max] = RANGE[group.ageGroup][i];
          expect(value).toBeGreaterThanOrEqual(min);
          expect(value).toBeLessThanOrEqual(max);
        });
      });
    }
  }

  it("keeps salt, seaweed, and horse meat out of baby food", () => {
    for (const group of ageGroups.slice(0, 2)) {
      for (const recipe of group.recipes) {
        const foods = recipeFoods(recipe).map((item) => item.food);
        expect(foods).not.toContain("rumput-laut");
        expect(foods).not.toContain("kuda");
      }
    }
    for (const group of ageGroups.slice(0, 3)) {
      for (const recipe of group.recipes) {
        const extras = recipe.ingredients.filter((i) => typeof i === "string");
        expect(extras.join(" ")).not.toMatch(/garam|gula/i);
      }
    }
  });
});
