import { FoodIcon } from "@/components/food-art";
import { NutritionList } from "@/components/recipes/nutrition-list";
import { foodName, nutritionOf } from "@/lib/foods/composition";
import type {
  FeedingAdvice,
  LocalFood,
  Serving,
  Source,
} from "@/lib/foods/local-foods";
import { strings } from "@/lib/strings";

function SourceLinks({ sources }: { sources: Source[] }) {
  return (
    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
      {strings.localFoodSources}:{" "}
      {sources.map((source, i) => (
        <span key={source.url}>
          {i > 0 ? "; " : null}
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline underline-offset-2 hover:text-foreground"
          >
            {source.label}
          </a>
        </span>
      ))}
    </p>
  );
}

type Props = { advice: FeedingAdvice; foods: LocalFood[]; serving: Serving };

export function LocalFoodRecommendation({ advice, foods, serving }: Props) {
  return (
    <section className="grid gap-3" aria-labelledby="local-food-heading">
      <h3
        id="local-food-heading"
        className="font-display text-lg font-semibold"
      >
        {strings.localFoodTitle}
      </h3>
      <p className="text-sm text-muted-foreground">{strings.localFoodIntro}</p>

      <div className="rounded-xl bg-secondary p-4">
        <p className="text-sm font-semibold">{advice.title}</p>
        <ul className="mt-2 grid list-disc gap-1.5 pl-5 text-sm leading-relaxed">
          {advice.points.map((point) => (
            <li key={point.text}>
              {point.text}{" "}
              <a
                href={point.source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary underline underline-offset-2 hover:text-foreground"
              >
                ({point.source.label})
              </a>
            </li>
          ))}
        </ul>
        {advice.note ? (
          <p className="mt-3 text-sm text-muted-foreground">{advice.note}</p>
        ) : null}
      </div>

      <ul className="grid gap-3">
        {foods.map((food) => (
          <li key={food.id} className="box p-4">
            <div className="flex items-center gap-3">
              <FoodIcon food={food.tkpi} className="size-14 shrink-0" />
              <h4 className="font-display text-base font-semibold leading-snug">
                {food.name}
              </h4>
            </div>
            <dl className="mt-2 grid gap-2 text-sm leading-relaxed">
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">
                  {strings.localFoodWhere}
                </dt>
                <dd>{food.where}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">
                  {strings.localFoodNutrients}
                </dt>
                <dd>{food.nutrients}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold text-muted-foreground">
                  {strings.localFoodHowTo}
                </dt>
                <dd>{food[serving]}</dd>
              </div>
            </dl>
            <p className="mt-3 mb-2 text-xs font-semibold text-muted-foreground">
              {strings.per100g} {foodName(food.tkpi).toLowerCase()}
            </p>
            <NutritionList
              nutrition={nutritionOf([{ food: food.tkpi, g: 100 }])}
              className="text-sm"
            />
            <SourceLinks sources={food.sources} />
          </li>
        ))}
      </ul>
    </section>
  );
}
