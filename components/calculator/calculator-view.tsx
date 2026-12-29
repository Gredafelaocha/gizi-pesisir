"use client";

import { useEffect, useRef, useState } from "react";

import {
  CalculatorForm,
  type CalculatorFormValues,
  type ChildCalculator,
} from "@/components/calculator/calculator-form";
import { DailyNeeds } from "@/components/calculator/daily-needs";
import { LocalFoodRecommendation } from "@/components/calculator/local-food-recommendation";
import { RecipeRecommendation } from "@/components/calculator/recipe-recommendation";
import { ResultCard } from "@/components/calculator/result-card";
import {
  calculateGrowth,
  type GrowthResult,
} from "@/lib/growth/growth-calculator";
import { foodsForAge, getFeedingAdvice } from "@/lib/foods/local-foods";
import { recommendRecipes } from "@/lib/recipes/recommend-recipes";
import type { Recipe } from "@/lib/recipes/types";

/** Form and results for the balita (0-60 months) and anak (61-155 months) calculators. */
export function CalculatorView({ kind }: { kind: ChildCalculator }) {
  const [result, setResult] = useState<GrowthResult | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [ageGroup, setAgeGroup] = useState<string | null>(null);
  const [shouldScrollToResult, setShouldScrollToResult] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  function handleSubmit(values: CalculatorFormValues) {
    const next = calculateGrowth({
      ageMonths: values.ageYears * 12 + values.ageMonths,
      weightKg: values.weightKg,
      heightCm: values.heightCm,
      position: values.position,
      sex: values.sex,
    });
    const recommended = recommendRecipes(next);
    setResult(next);
    setRecipes(recommended.recipes);
    setAgeGroup(recommended.ageGroup);
    setShouldScrollToResult(true);
  }

  useEffect(() => {
    if (!shouldScrollToResult || !result || !resultsRef.current) {
      return;
    }

    requestAnimationFrame(() => {
      resultsRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
      setShouldScrollToResult(false);
    });
  }, [result, shouldScrollToResult]);

  return (
    <div
      className={
        result
          ? "grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10"
          : "grid max-w-xl gap-8"
      }
    >
      <CalculatorForm kind={kind} onSubmit={handleSubmit} />

      {result ? (
        <div
          ref={resultsRef}
          className="grid gap-8 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
        >
          <ResultCard result={result} />
          <DailyNeeds ageMonths={result.ageMonths} sex={result.sex} />
          <LocalFoodRecommendation
            advice={getFeedingAdvice(result)}
            foods={foodsForAge(result.ageMonths)}
            serving={result.ageMonths < 24 ? "baby" : "child"}
          />
          {kind === "balita" ? (
            <RecipeRecommendation
              ageGroup={ageGroup}
              recipes={recipes}
              tooYoung={result.ageMonths < 6}
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
