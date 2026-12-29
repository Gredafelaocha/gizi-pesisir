import type { Nutrition } from "@/lib/foods/composition";
import { REF } from "@/lib/references";
import { strings } from "@/lib/strings";
import { cn, fmt1 } from "@/lib/utils";

/** Six nutrients in a grid, each with its unit. */
export function NutritionList({
  nutrition,
  className,
}: {
  nutrition: Nutrition;
  className?: string;
}) {
  const items = [
    [strings.energyLabel, Math.round(nutrition.energy), strings.unitKkal],
    [strings.proteinLabel, fmt1(nutrition.protein), strings.unitGram],
    [strings.fatLabel, fmt1(nutrition.fat), strings.unitGram],
    [strings.carbLabel, fmt1(nutrition.carb), strings.unitGram],
    [
      strings.calciumLabel,
      Math.round(nutrition.calcium).toLocaleString("id-ID"),
      strings.unitMg,
    ],
    [strings.ironLabel, fmt1(nutrition.iron), strings.unitMg],
  ];
  return (
    <dl className={cn("grid grid-cols-2 gap-2 sm:grid-cols-3", className)}>
      {items.map(([label, value, unit]) => (
        <div key={label} className="rounded-xl bg-secondary px-3 py-2">
          <dt className="text-xs text-muted-foreground">{label}</dt>
          <dd className="font-semibold">
            {value} {unit}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TkpiLink() {
  return (
    <a
      href={REF.tkpi2017.url}
      target="_blank"
      rel="noopener noreferrer"
      className="text-primary underline underline-offset-2 hover:text-foreground"
    >
      {REF.tkpi2017.label}
    </a>
  );
}
