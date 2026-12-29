import Link from "next/link";

import { FoodIcon } from "@/components/food-art";
import { PageFrame } from "@/components/layout/page-frame";
import { RecipeCard } from "@/components/recipes/recipe-card";
import { buttonVariants } from "@/components/ui/button";
import { ageGroups } from "@/lib/recipes/recipes";
import { REF } from "@/lib/references";
import { strings } from "@/lib/strings";
import { cn } from "@/lib/utils";

const [featuredGroup] = ageGroups;

const sectionTitle =
  "mb-4 text-[clamp(1.4rem,3.6vw,2rem)] leading-tight font-bold";
const cardTitle = "mb-1 text-xl leading-tight font-bold";
const pathCard =
  "box rounded-[20px] p-[18px] transition-transform hover:-rotate-[0.6deg]";

export default function HomePage() {
  return (
    <PageFrame width="wide">
      <section className="grid items-center gap-6 min-[901px]:grid-cols-[1.15fr_1fr]">
        <div>
          <h1 className="my-2 text-[clamp(2rem,6vw,3.5rem)] leading-[1.15] font-bold">
            {strings.landingHeadline}
          </h1>
          <p className="max-w-[46ch] text-lg text-muted-foreground">
            {strings.landingSupport}
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Link href="/kalkulator" className={buttonVariants()}>
              {strings.ctaCalculator}
            </Link>
            <Link
              href="/panduan-mpasi"
              className={buttonVariants({ variant: "outline" })}
            >
              {strings.ctaRecipes}
            </Link>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            {strings.offlineHint}
          </p>
        </div>

        <div className="w-full max-w-[400px] justify-self-center">
          <RecipeCard
            recipe={featuredGroup.recipes[0]}
            ageGroup={featuredGroup.ageGroup}
          />
        </div>
      </section>

      <div className="wave mt-9 mb-[18px]" aria-hidden />

      <section aria-labelledby="cara-pakai">
        <h2 id="cara-pakai" className={sectionTitle}>
          {strings.howTitle}
        </h2>
        <ol className="grid gap-6 min-[761px]:grid-cols-3 min-[761px]:gap-[18px]">
          {strings.howSteps.map((step, i) => (
            <li
              key={step.title}
              className={cn(
                "box relative rounded-[20px] px-4 pt-[18px] pb-4",
                i === 1 ? "rotate-[0.5deg] bg-[#fffaf0]" : "-rotate-[0.6deg]",
              )}
            >
              <span
                aria-hidden
                className="absolute -top-3.5 left-3.5 grid size-[34px] place-items-center rounded-full border-2 border-ink bg-gold font-extrabold"
              >
                {i + 1}
              </span>
              <h3 className={cn(cardTitle, "mt-1.5")}>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="wave mt-9 mb-[18px]" aria-hidden />

      <section aria-labelledby="fitur">
        <h2 id="fitur" className={sectionTitle}>
          {strings.landingFeatureGuideTitle}
        </h2>
        <div className="grid gap-4 min-[561px]:grid-cols-3 min-[901px]:grid-cols-[1.2fr_1fr]">
          {/* Balita leads because preventing stunting is the app's main purpose */}
          <div className="box rounded-[20px] bg-gold p-[18px] min-[561px]:col-span-full min-[901px]:col-span-1 min-[901px]:row-span-3">
            <h3 className={cardTitle}>
              {strings.calcBalitaTitle} {strings.calcBalitaRange}
            </h3>
            <p>{strings.landingStuntingFocus}</p>
            <p className="mt-4 font-bold">{strings.stuntingQuickTitle}</p>
            <p>
              {strings.stuntingQuickBody}{" "}
              <a
                href={REF.whoMalnutrition.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm underline underline-offset-2"
              >
                ({REF.whoMalnutrition.label})
              </a>
            </p>
            <Link
              href="/kalkulator/balita"
              className={cn(buttonVariants({ variant: "outline" }), "mt-5")}
            >
              {strings.ctaBalita}
            </Link>
          </div>
          <Link href="/kalkulator/anak" className={pathCard}>
            <h3 className={cardTitle}>
              {strings.calcAnakTitle} {strings.calcAnakRange}
            </h3>
            <p>{strings.calcAnakDetail}</p>
          </Link>
          <Link href="/kalkulator/dewasa" className={pathCard}>
            <h3 className={cardTitle}>
              {strings.calcDewasaTitle} {strings.calcDewasaRange}
            </h3>
            <p>{strings.calcDewasaDetail}</p>
          </Link>
          <Link href="/panduan-mpasi" className={pathCard}>
            <FoodIcon
              food="kembung"
              className="float-right -mt-1.5 -mr-1 mb-1.5 ml-2.5 w-20"
            />
            <h3 className={cardTitle}>{strings.navRecipes}</h3>
            <p>{strings.landingFeatureGuideRecipes}</p>
          </Link>
        </div>
      </section>
    </PageFrame>
  );
}
