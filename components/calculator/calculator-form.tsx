"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, useWatch, type Resolver } from "react-hook-form";
import { z } from "zod";

import { SexToggle, toggleItemClass } from "@/components/calculator/sex-toggle";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  MAX_AGE_MONTHS,
  UNDER_FIVE_MAX_MONTHS,
  type MeasurePosition,
} from "@/lib/growth/growth-calculator";
import { strings } from "@/lib/strings";

export type ChildCalculator = "balita" | "anak";

const LIMITS = {
  balita: {
    minYears: 0,
    maxYears: 5,
    minMonths: 0,
    maxMonths: UNDER_FIVE_MAX_MONTHS,
    error: strings.ageErrorBalita,
  },
  anak: {
    minYears: 5,
    maxYears: 12,
    minMonths: UNDER_FIVE_MAX_MONTHS + 1,
    maxMonths: MAX_AGE_MONTHS,
    error: strings.ageErrorAnak,
  },
} as const;

function makeSchema(kind: ChildCalculator) {
  const limit = LIMITS[kind];
  return z
    .object({
      ageYears: z
        .number({ error: "Isi tahun (0 bila belum 1 tahun)" })
        .int("Tahun harus bilangan bulat")
        .min(limit.minYears, limit.error)
        .max(limit.maxYears, limit.error),
      ageMonths: z
        .number({ error: "Isi bulan (0 bila pas sekian tahun)" })
        .int("Bulan harus bilangan bulat")
        .min(0, "Bulan minimal 0")
        .max(11, "Bulan maksimal 11"),
      weightKg: z
        .number({ error: "Berat badan wajib diisi" })
        .min(1, "Berat minimal 1,0 kg")
        .max(120, "Berat maksimal 120,0 kg"),
      heightCm: z
        .number({ error: "Tinggi badan wajib diisi" })
        .min(30, "Tinggi minimal 30,0 cm")
        .max(190, "Tinggi maksimal 190,0 cm"),
      position: z.enum(["lying", "standing"]).optional(),
      sex: z.enum(["male", "female"], { error: "Pilih jenis kelamin" }),
    })
    .refine(
      (v) => {
        const total = v.ageYears * 12 + v.ageMonths;
        return total >= limit.minMonths && total <= limit.maxMonths;
      },
      { message: limit.error, path: ["ageYears"] },
    );
}

const schemas = { balita: makeSchema("balita"), anak: makeSchema("anak") };

export type CalculatorFormValues = z.infer<ReturnType<typeof makeSchema>>;

type Props = {
  kind: ChildCalculator;
  onSubmit: (values: CalculatorFormValues) => void;
};

export function CalculatorForm({ kind, onSubmit }: Props) {
  const balita = kind === "balita";
  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<CalculatorFormValues>({
    resolver: zodResolver(
      schemas[kind] as never,
    ) as Resolver<CalculatorFormValues>,
    mode: "onBlur",
  });

  const [sex, position] = useWatch({ control, name: ["sex", "position"] });

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="box grid gap-5 rounded-[20px] p-4"
      noValidate
    >
      <fieldset className="grid gap-2">
        <legend className="mb-2 text-sm leading-none font-medium">
          {strings.fieldAge}
        </legend>
        <div className="grid grid-cols-2 gap-3">
          <div className="grid gap-1.5">
            <Label htmlFor="ageYears" className="text-muted-foreground">
              {strings.fieldAgeYears}
            </Label>
            <Input
              id="ageYears"
              type="number"
              inputMode="numeric"
              min={LIMITS[kind].minYears}
              max={LIMITS[kind].maxYears}
              step={1}
              aria-invalid={!!errors.ageYears}
              {...register("ageYears", { valueAsNumber: true })}
            />
          </div>
          <div className="grid gap-1.5">
            <Label htmlFor="ageMonths" className="text-muted-foreground">
              {strings.fieldAgeMonths}
            </Label>
            <Input
              id="ageMonths"
              type="number"
              inputMode="numeric"
              min={0}
              max={11}
              step={1}
              aria-invalid={!!errors.ageMonths}
              {...register("ageMonths", { valueAsNumber: true })}
            />
          </div>
        </div>
        {errors.ageYears ? (
          <p className="text-sm text-destructive">{errors.ageYears.message}</p>
        ) : null}
        {errors.ageMonths ? (
          <p className="text-sm text-destructive">{errors.ageMonths.message}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {balita ? strings.fieldAgeHelpBalita : strings.fieldAgeHelpAnak}
        </p>
      </fieldset>

      <div className="grid gap-2">
        <Label htmlFor="weightKg">{strings.fieldWeight}</Label>
        <Input
          id="weightKg"
          type="number"
          inputMode="decimal"
          min={1}
          max={120}
          step={0.1}
          aria-invalid={!!errors.weightKg}
          {...register("weightKg", { valueAsNumber: true })}
        />
        {errors.weightKg ? (
          <p className="text-sm text-destructive">{errors.weightKg.message}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {strings.fieldWeightHelp}
        </p>
      </div>

      <div className="grid gap-2">
        <Label htmlFor="heightCm">
          {balita ? strings.fieldHeight : strings.fieldHeightAdult}
        </Label>
        <Input
          id="heightCm"
          type="number"
          inputMode="decimal"
          min={30}
          max={190}
          step={0.1}
          aria-invalid={!!errors.heightCm}
          {...register("heightCm", { valueAsNumber: true })}
        />
        {errors.heightCm ? (
          <p className="text-sm text-destructive">{errors.heightCm.message}</p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          {balita ? strings.fieldHeightHelp : strings.fieldHeightHelpStanding}
        </p>
      </div>

      {balita ? (
        <div className="grid gap-2">
          <Label id="position-label">{strings.fieldPosition}</Label>
          <ToggleGroup
            value={position ? [position] : []}
            onValueChange={(value) => {
              setValue("position", value[0] as MeasurePosition | undefined, {
                shouldDirty: true,
              });
            }}
            aria-labelledby="position-label"
            className="grid w-full grid-cols-2 gap-2"
          >
            <ToggleGroupItem value="lying" className={toggleItemClass}>
              {strings.positionLying}
            </ToggleGroupItem>
            <ToggleGroupItem value="standing" className={toggleItemClass}>
              {strings.positionStanding}
            </ToggleGroupItem>
          </ToggleGroup>
          <p className="text-xs text-muted-foreground">
            {strings.fieldPositionHelp}
          </p>
        </div>
      ) : null}

      <SexToggle
        value={sex}
        onChange={(next) =>
          setValue("sex", next, { shouldValidate: true, shouldDirty: true })
        }
        error={errors.sex?.message}
        help={strings.fieldSexHelp}
      />

      <Button type="submit" className="w-full">
        {strings.submitCalculate}
      </Button>
    </form>
  );
}
