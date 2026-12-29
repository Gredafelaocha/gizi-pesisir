import Link from "next/link";

import { DishArt } from "@/components/food-art";
import { Badge } from "@/components/ui/badge";
import { recipeFoods, recipeNutrition } from "@/lib/recipes/recipes";
import type { Recipe } from "@/lib/recipes/types";
import { strings } from "@/lib/strings";
import { fmt1 } from "@/lib/utils";

type Props = {
  recipe: Recipe;
  ageGroup: string;
};

export function RecipeCard({ recipe, ageGroup }: Props) {
  const { energy, protein, fat, iron } = recipeNutrition(recipe);
  const pills = [
    [strings.energyLabel, `${Math.round(energy)} ${strings.unitKkal}`],
    [strings.proteinLabel, `${fmt1(protein)} ${strings.unitGram}`],
    [strings.fatLabel, `${fmt1(fat)} ${strings.unitGram}`],
    [strings.ironLabel, `${fmt1(iron)} ${strings.unitMg}`],
  ];

  return (
    <Link
      href={`/panduan-mpasi/${ageGroup}/${recipe.id}`}
      className="box block h-full overflow-hidden transition-transform hover:-rotate-[0.6deg]"
    >
      <div className="border-b-2 border-ink bg-accent px-4 py-3">
        <DishArt
          foods={recipeFoods(recipe).map((item) => item.food)}
          vessel={recipe.vessel}
          className="mx-auto h-auto w-full max-w-60"
        />
      </div>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-semibold leading-snug">
            {recipe.title}
          </h3>
          <Badge variant="secondary" className="shrink-0">
            {recipe.servings} {strings.servingsLabel}
          </Badge>
        </div>
        <ul className="mt-3 flex flex-wrap gap-1.5">
          {pills.map(([label, value]) => (
            <li
              key={label}
              className="rounded-full bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground"
            >
              <span className="text-muted-foreground">{label}: </span>
              {value}
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
