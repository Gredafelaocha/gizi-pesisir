import { dailyNeed } from "@/lib/foods/akg";
import type { Sex } from "@/lib/growth/growth-calculator";
import { REF, type Source } from "@/lib/references";
import { strings } from "@/lib/strings";

function Note({ text, source }: { text: string; source: Source }) {
  return (
    <p className="text-sm leading-relaxed text-muted-foreground">
      {text}{" "}
      <a
        href={source.url}
        target="_blank"
        rel="noopener noreferrer"
        className="text-xs text-primary underline underline-offset-2 hover:text-foreground"
      >
        ({source.label})
      </a>
    </p>
  );
}

/** AKG 2019 daily needs for the person's age group and sex. */
export function DailyNeeds({
  ageMonths,
  sex,
}: {
  ageMonths: number;
  sex: Sex;
}) {
  const need = dailyNeed(ageMonths, sex);
  const items = [
    [strings.energyLabel, need.energyKcal, strings.unitKkal],
    [strings.proteinLabel, need.proteinG, strings.unitGram],
    [strings.fatLabel, need.fatG, strings.unitGram],
    [strings.carbLabel, need.carbG, strings.unitGram],
    [strings.fiberLabel, need.fiberG, strings.unitGram],
    [strings.waterLabel, need.waterMl, strings.unitMl],
  ] as const;

  return (
    <section
      aria-labelledby="daily-needs-heading"
      className="grid gap-3 box p-4"
    >
      <div>
        <h3
          id="daily-needs-heading"
          className="font-display text-lg font-semibold"
        >
          {strings.dailyNeedsTitle}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {strings.dailyNeedsGroup}: {need.group}
        </p>
      </div>
      {ageMonths < 6 ? (
        <Note text={strings.dailyNeedsBreastfed} source={REF.akg2019} />
      ) : (
        <>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {items.map(([label, value, unit]) => (
              <li
                key={label}
                className="rounded-xl bg-secondary px-2 py-3 text-center"
              >
                <p className="text-[0.65rem] tracking-wide text-muted-foreground uppercase">
                  {label}
                </p>
                <p className="mt-1 text-sm font-semibold">
                  {value.toLocaleString("id-ID")} {unit}
                </p>
              </li>
            ))}
          </ul>
          {ageMonths < 24 ? (
            <Note
              text={strings.dailyNeedsBreastmilkShare}
              source={REF.whoIycf}
            />
          ) : null}
          <Note text={strings.dailyNeedsNote} source={REF.akg2019} />
        </>
      )}
    </section>
  );
}
