"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { z } from "zod";

import { DailyNeeds } from "@/components/calculator/daily-needs";
import { LocalFoodRecommendation } from "@/components/calculator/local-food-recommendation";
import { StatusIcon, toneClasses } from "@/components/calculator/result-card";
import { SexToggle } from "@/components/calculator/sex-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  ADULT_MIN_YEARS,
  calculateAdult,
  type AdultResult,
  type Sex,
} from "@/lib/growth/growth-calculator";
import { getAdultAdvice, localFoods } from "@/lib/foods/local-foods";
import { strings } from "@/lib/strings";
import { cn, fmt1 } from "@/lib/utils";

const adultSchema = z.object({
  ageYears: z
    .number({ error: "Usia wajib diisi" })
    .int("Usia harus bilangan bulat")
    .min(ADULT_MIN_YEARS, strings.ageErrorAdult)
    .max(120, "Usia maksimal 120 tahun"),
  weightKg: z
    .number({ error: "Berat badan wajib diisi" })
    .min(20, "Berat minimal 20,0 kg")
    .max(300, "Berat maksimal 300,0 kg"),
  heightCm: z
    .number({ error: "Tinggi badan wajib diisi" })
    .min(100, "Tinggi minimal 100,0 cm")
    .max(250, "Tinggi maksimal 250,0 cm"),
  sex: z.enum(["male", "female"], { error: "Pilih jenis kelamin" }),
});

type AdultFormValues = z.infer<typeof adultSchema>;

const FIELDS = [
  {
    name: "ageYears",
    label: strings.fieldAgeAdult,
    help: strings.fieldAgeAdultHelp,
    mode: "numeric",
    step: 1,
  },
  {
    name: "weightKg",
    label: strings.fieldWeight,
    help: strings.fieldWeightHelp,
    mode: "decimal",
    step: 0.1,
  },
  {
    name: "heightCm",
    label: strings.fieldHeightAdult,
    help: strings.fieldHeightHelpStanding,
    mode: "decimal",
    step: 0.1,
  },
] as const;

function AdultResultCard({ result }: { result: AdultResult }) {
  const { status } = result;
  const [low, high] = result.normalWeightKg;
  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="grid gap-4"
      aria-live="polite"
    >
      <div className={cn("rounded-2xl border-2 p-4", toneClasses(status.tone))}>
        <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
          {strings.adultResultTitle} · {result.ageYears} tahun
        </p>
        <div className="mt-2 flex items-start gap-3">
          <StatusIcon tone={status.tone} />
          <div>
            <h2 className="font-display text-xl font-semibold leading-snug text-current">
              {status.label}
            </h2>
            <p className="mt-1 text-sm opacity-90">
              IMT {fmt1(result.bmi)} {strings.unitBmi}
            </p>
          </div>
        </div>
      </div>

      <dl className="grid gap-3 box p-4 text-sm">
        <div className="grid gap-1">
          <dt className="font-medium text-muted-foreground">
            {strings.adultBmiLabel}
          </dt>
          <dd className="font-semibold">
            {fmt1(result.bmi)} {strings.unitBmi} · {status.label}
          </dd>
        </div>
        <div className="grid gap-1 border-t border-border pt-3">
          <dt className="font-medium text-muted-foreground">
            {strings.adultRiskLabel}
          </dt>
          <dd className="font-semibold">{status.risk}</dd>
        </div>
        <div className="grid gap-1 border-t border-border pt-3">
          <dt className="font-medium text-muted-foreground">
            {strings.adultNormalRangeLabel}
          </dt>
          <dd className="font-semibold">
            {fmt1(low)}–{fmt1(high)} kg
          </dd>
        </div>
        <div className="grid gap-1 border-t border-border pt-3">
          <dt className="font-medium text-muted-foreground">
            {strings.adultAsiaLabel}
          </dt>
          <dd className="leading-relaxed">
            {strings.adultAsiaNote}
            {result.asiaActionPoint ? (
              <strong className="mt-1 block">
                {strings.adultAsiaPassed} {fmt1(result.asiaActionPoint)}.
              </strong>
            ) : null}
          </dd>
        </div>
        <p className="border-t border-border pt-3 text-xs text-muted-foreground">
          {strings.standardLabel}: {strings.standardAdult}
        </p>
      </dl>
    </motion.section>
  );
}

export function AdultCalculator() {
  const [result, setResult] = useState<(AdultResult & { sex: Sex }) | null>(
    null,
  );
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<AdultFormValues>({
    resolver: zodResolver(adultSchema as never) as Resolver<AdultFormValues>,
    mode: "onBlur",
  });
  const sex = useWatch({ control, name: "sex" });

  useEffect(() => {
    if (result)
      requestAnimationFrame(() =>
        resultsRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        }),
      );
  }, [result]);

  return (
    <div
      className={
        result
          ? "grid gap-8 lg:grid-cols-2 lg:items-start lg:gap-10"
          : "grid max-w-xl gap-8"
      }
    >
      <form
        onSubmit={handleSubmit((values) =>
          setResult({ ...calculateAdult(values), sex: values.sex }),
        )}
        className="box grid gap-5 rounded-[20px] p-4"
        noValidate
      >
        {FIELDS.map((field) => (
          <div key={field.name} className="grid gap-2">
            <Label htmlFor={field.name}>{field.label}</Label>
            <Input
              id={field.name}
              type="number"
              inputMode={field.mode}
              step={field.step}
              aria-invalid={!!errors[field.name]}
              {...register(field.name, { valueAsNumber: true })}
            />
            {errors[field.name] ? (
              <p className="text-sm text-destructive">
                {errors[field.name]?.message}
              </p>
            ) : null}
            <p className="text-xs text-muted-foreground">{field.help}</p>
          </div>
        ))}
        <SexToggle
          value={sex}
          onChange={(next) =>
            setValue("sex", next, { shouldValidate: true, shouldDirty: true })
          }
          error={errors.sex?.message}
          help={strings.fieldSexHelpAdult}
        />
        <Button type="submit" className="w-full">
          {strings.submitCalculate}
        </Button>
      </form>

      {result ? (
        <div
          ref={resultsRef}
          className="grid gap-8 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10"
        >
          <AdultResultCard result={result} />
          <DailyNeeds ageMonths={result.ageYears * 12} sex={result.sex} />
          <LocalFoodRecommendation
            advice={getAdultAdvice(result)}
            foods={localFoods}
            serving="adult"
          />
        </div>
      ) : null}
    </div>
  );
}
