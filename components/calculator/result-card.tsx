"use client";

import { motion } from "framer-motion";
import { AlertTriangle, CheckCircle2, Info, OctagonAlert } from "lucide-react";

import {
  formatAge,
  type GrowthResult,
  type IndicatorStatus,
  type StatusTone,
} from "@/lib/growth/growth-calculator";
import { strings } from "@/lib/strings";
import { cn, fmt1 } from "@/lib/utils";

export function toneClasses(tone: StatusTone) {
  switch (tone) {
    case "urgent":
      return "border-urgent/40 bg-urgent/8 text-urgent";
    case "attention":
      return "border-attention/40 bg-attention/8 text-attention";
    case "ok":
      return "border-ok/40 bg-ok/10 text-ok";
    default:
      return "border-border bg-muted text-neutral-status";
  }
}

export function StatusIcon({ tone }: { tone: StatusTone }) {
  if (tone === "urgent")
    return <OctagonAlert className="size-6 shrink-0" aria-hidden />;
  if (tone === "attention")
    return <AlertTriangle className="size-6 shrink-0" aria-hidden />;
  if (tone === "ok")
    return <CheckCircle2 className="size-6 shrink-0" aria-hidden />;
  return <Info className="size-6 shrink-0" aria-hidden />;
}

type Key = GrowthResult["primarySource"];

export function ResultCard({ result }: { result: GrowthResult }) {
  const { under5 } = result;
  const label: Record<Key, string> = {
    hfa: strings.hfaLabel,
    wfa: strings.wfaLabel,
    wfh:
      result.ageMonths < 24 ? strings.wfhLabelLength : strings.wfhLabelHeight,
    bmi: strings.bmiLabel,
  };
  const indicators: Array<{ key: Key; status: IndicatorStatus | null }> = under5
    ? [
        { key: "hfa", status: result.hfa },
        { key: "wfh", status: under5.wfh },
        { key: "bmi", status: result.bmiStatus },
        { key: "wfa", status: under5.wfa },
      ]
    : [
        { key: "bmi", status: result.bmiStatus },
        { key: "hfa", status: result.hfa },
      ];

  const kg = (v: number) => `${fmt1(v)} kg`;
  const comparisons: Array<{
    key: Key;
    child: string;
    normal: string;
    diff: number;
    unit: string;
  }> = [
    ...(under5
      ? [
          {
            key: "wfa" as const,
            child: kg(result.weightKg),
            normal: kg(under5.weightKgNormal),
            diff: under5.weightDiffKg,
            unit: "kg",
          },
        ]
      : []),
    {
      key: "hfa",
      child: `${fmt1(result.heightCm)} cm`,
      normal: `${fmt1(result.heightCmNormal)} cm`,
      diff: result.heightDiffCm,
      unit: "cm",
    },
    ...(under5?.wfhWeightNormal
      ? [
          {
            key: "wfh" as const,
            child: kg(result.weightKg),
            normal: kg(under5.wfhWeightNormal),
            diff: result.weightKg - under5.wfhWeightNormal,
            unit: "kg",
          },
        ]
      : []),
    {
      key: "bmi",
      child: `${fmt1(result.bmi)} ${strings.unitBmi}`,
      normal: `${fmt1(result.bmiNormal)} ${strings.unitBmi}`,
      diff: result.bmi - result.bmiNormal,
      unit: strings.unitBmi,
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className="grid gap-4"
      aria-live="polite"
    >
      <div
        className={cn(
          "rounded-2xl border-2 p-4",
          toneClasses(result.primary.tone),
        )}
      >
        <p className="text-xs font-semibold uppercase tracking-wide opacity-80">
          {strings.resultTitle} · {formatAge(result.ageMonths)}
        </p>
        <div className="mt-2 flex items-start gap-3">
          <StatusIcon tone={result.primary.tone} />
          <div>
            <h2 className="font-display text-xl font-semibold leading-snug text-current">
              {result.primary.label}
            </h2>
            <p className="mt-1 text-sm opacity-90">
              {label[result.primarySource]}
              {" · utama"}
            </p>
          </div>
        </div>
      </div>

      {result.heightAdjustCm !== 0 ? (
        <p className="rounded-xl bg-secondary p-4 text-sm leading-relaxed">
          {result.heightAdjustCm > 0
            ? strings.heightAdjustedUp
            : strings.heightAdjustedDown}
        </p>
      ) : null}

      {result.implausible ? (
        <p
          role="alert"
          className="rounded-2xl border-2 border-urgent/40 bg-urgent/8 p-4 text-sm font-medium leading-relaxed text-urgent"
        >
          {strings.implausibleWarning}
        </p>
      ) : null}

      <div className="grid gap-3 box p-4">
        {indicators.map((item, i) => (
          <div
            key={item.key}
            className={cn("grid gap-1", i > 0 && "border-t border-border pt-3")}
          >
            <p className="text-sm font-medium text-muted-foreground">
              {label[item.key]}
            </p>
            <p
              className={cn(
                "text-sm",
                item.status ? "font-semibold" : "text-muted-foreground",
              )}
            >
              {item.status ? item.status.label : strings.wfhOutOfRange}
            </p>
          </div>
        ))}
        <p className="border-t border-border pt-3 text-xs text-muted-foreground">
          {strings.standardLabel}:{" "}
          {under5 ? strings.standardUnderFive : strings.standardSchoolAge}
        </p>

        <details className="border-t border-border">
          <summary className="cursor-pointer py-3 text-sm font-medium text-muted-foreground">
            {strings.zScoreDetail}
          </summary>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            {strings.zScoreSimpleExplain}
          </p>
          <dl className="mt-2 grid gap-1 text-sm">
            {indicators.map((item) =>
              item.status ? (
                <div key={item.key} className="flex justify-between gap-3">
                  <dt>{label[item.key]}</dt>
                  <dd className="font-mono">{item.status.zScore.toFixed(2)}</dd>
                </div>
              ) : null,
            )}
          </dl>
        </details>
      </div>

      <div className="box p-4">
        <h3 className="font-display text-lg font-semibold">
          {strings.resultComparisonTitle}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground">
          {under5
            ? strings.stuntingExplainFromResult
            : strings.bmiExplainSchoolAge}
        </p>
        <div className="mt-4 grid gap-3">
          {comparisons.map((item) => {
            const absDiff = Math.abs(item.diff);
            const directionLabel =
              absDiff < 0.05
                ? strings.differenceOnNormal
                : item.diff > 0
                  ? strings.differenceAboveNormal
                  : strings.differenceBelowNormal;
            return (
              <div key={item.key} className="rounded-xl bg-secondary p-3">
                <p className="text-sm font-medium text-muted-foreground">
                  {label[item.key]}
                </p>
                <dl className="mt-2 grid gap-1 text-sm">
                  <div className="flex items-center justify-between gap-3">
                    <dt>{strings.childValueLabel}</dt>
                    <dd className="font-semibold">{item.child}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt>{strings.whoNormalLabel}</dt>
                    <dd>{item.normal}</dd>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <dt>{strings.differenceLabel}</dt>
                    <dd>
                      {fmt1(absDiff)} {item.unit} {directionLabel}
                    </dd>
                  </div>
                </dl>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
