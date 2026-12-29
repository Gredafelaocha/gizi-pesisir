import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { DishArt } from "@/components/food-art";
import { IngredientChecklist } from "@/components/recipes/ingredient-checklist";
import { NutritionList, TkpiLink } from "@/components/recipes/nutrition-list";
import { Badge } from "@/components/ui/badge";
import { strings } from "@/lib/strings";
import { foodName } from "@/lib/foods/composition";
import { recipeFoods, recipeNutrition } from "@/lib/recipes/recipes";
import type { Recipe } from "@/lib/recipes/types";

type Props = {
  recipe: Recipe;
  ageGroup: string;
  label: string;
};

export function RecipeDetail({ recipe, ageGroup, label }: Props) {
  return (
    <article className="grid gap-6">
      <Link
        href={`/panduan-mpasi/${ageGroup}`}
        className="inline-flex min-h-11 w-fit items-center gap-2 text-sm font-medium text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden />
        {strings.backToGuide}
      </Link>

      <DishArt
        foods={recipeFoods(recipe).map((item) => item.food)}
        vessel={recipe.vessel}
        className="box h-auto w-full max-w-sm bg-accent p-4"
      />

      <header className="grid gap-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-primary">
          {label}
        </p>
        <h1 className="font-display text-3xl font-semibold leading-tight">
          {recipe.title}
        </h1>
        <Badge variant="secondary" className="w-fit">
          {recipe.servings} {strings.servingsLabel}
        </Badge>
        {recipe.fruit ? (
          <p className="text-sm text-muted-foreground">
            <span className="font-semibold text-foreground">
              {strings.fruitLabel}:
            </span>{" "}
            {recipe.fruit}
          </p>
        ) : null}
      </header>

      {recipe.notes ? (
        <aside className="rounded-2xl border border-attention/30 bg-attention/10 px-4 py-3 text-sm leading-relaxed text-attention">
          {recipe.notes}
        </aside>
      ) : null}

      <section className="grid gap-3">
        <h2 className="font-display text-xl font-semibold">
          {strings.nutritionTitle}
        </h2>
        <NutritionList nutrition={recipeNutrition(recipe)} />
        <p className="text-sm text-muted-foreground">
          {strings.nutritionNote} {strings.localFoodSources}: <TkpiLink />
        </p>
      </section>

      <section className="grid gap-3">
        <h2 className="font-display text-xl font-semibold">
          {strings.ingredientsTitle}
        </h2>
        <IngredientChecklist
          ingredients={recipe.ingredients.map((item) =>
            typeof item === "string"
              ? item
              : `${foodName(item.food)} ${item.g} g${item.note ? ` (${item.note})` : ""}`,
          )}
        />
      </section>

      <section className="grid gap-3">
        <h2 className="font-display text-xl font-semibold">
          {strings.instructionsTitle}
        </h2>
        <ol className="grid gap-3">
          {recipe.instructions.map((step, index) => (
            <li key={index} className="flex gap-3 text-sm leading-relaxed">
              <span className="flex size-7 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-gold text-xs font-extrabold">
                {index + 1}
              </span>
              <span className="pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}
