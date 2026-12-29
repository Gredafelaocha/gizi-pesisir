import { describe, expect, it } from "vitest";

import { mapAgeToRecipeGroup } from "@/lib/recipes/recommend-recipes";

describe("mapAgeToRecipeGroup", () => {
  it("maps ages to recipe groups", () => {
    expect(mapAgeToRecipeGroup(5)).toBeNull();
    expect(mapAgeToRecipeGroup(61)).toBeNull();
    expect(mapAgeToRecipeGroup(7)).toBe("6-8-bulan");
    expect(mapAgeToRecipeGroup(10)).toBe("9-11-bulan");
    expect(mapAgeToRecipeGroup(18)).toBe("12-23-bulan");
    expect(mapAgeToRecipeGroup(36)).toBe("2-5-tahun");
  });
});
