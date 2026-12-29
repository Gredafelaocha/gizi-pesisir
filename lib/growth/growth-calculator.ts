import { bfa_boys } from "@/lib/growth/who-lms-tables/bfa-boys";
import { bfa_girls } from "@/lib/growth/who-lms-tables/bfa-girls";
import { hfa_boys } from "@/lib/growth/who-lms-tables/hfa-boys";
import { hfa_girls } from "@/lib/growth/who-lms-tables/hfa-girls";
import { wfa_boys } from "@/lib/growth/who-lms-tables/wfa-boys";
import { wfa_girls } from "@/lib/growth/who-lms-tables/wfa-girls";
import type { LmsRow } from "@/lib/growth/who-lms-tables/wfa-boys";
import {
  wfh_boys,
  wfh_girls,
  wfl_boys,
  wfl_girls,
  type LmsCmRow,
} from "@/lib/growth/who-lms-tables/wflh";

export type Sex = "male" | "female";

export type StatusSeverity = 0 | 1 | 2 | 3;

export type StatusTone = "urgent" | "attention" | "ok" | "neutral";

export type IndicatorStatus = {
  code: string;
  label: string;
  severity: StatusSeverity;
  tone: StatusTone;
  zScore: number;
};

/** Oldest age the child calculators accept: 12 years 11 months. */
export const MAX_AGE_MONTHS = 155;
/** WHO Child Growth Standards 2006 cover 0-60 months; WHO Reference 2007 starts at 61. */
export const UNDER_FIVE_MAX_MONTHS = 60;
/** WHO Reference 2007 runs to 19 years; adult BMI classes apply from there. */
export const ADULT_MIN_YEARS = 19;

/** Indicators the 2006 standards add for 0-60 months. */
export type UnderFiveIndicators = {
  wfa: IndicatorStatus;
  /** BB/PB (under 24 months) or BB/TB; null when the length/height is outside WHO's table. */
  wfh: IndicatorStatus | null;
  weightKgNormal: number;
  weightDiffKg: number;
  /** WHO median weight for this length/height. */
  wfhWeightNormal: number | null;
};

export type MeasurePosition = "lying" | "standing";

export type GrowthResult = {
  ageMonths: number;
  sex: Sex;
  weightKg: number;
  /** Height used for scoring, after the lying/standing correction. */
  heightCm: number;
  /** +0.7, -0.7 or 0 cm applied to the entered height. */
  heightAdjustCm: number;
  standard: "WHO 2006" | "WHO 2007";
  bmi: number;
  bmiNormal: number;
  bmiStatus: IndicatorStatus;
  hfa: IndicatorStatus;
  heightCmNormal: number;
  heightDiffCm: number;
  under5: UnderFiveIndicators | null;
  primary: IndicatorStatus;
  primarySource: "wfa" | "hfa" | "wfh" | "bmi";
  /** z-score outside WHO's plausibility range: likely a measuring or typing error. */
  implausible: boolean;
};

type Lms = Pick<LmsRow, "L" | "M" | "S">;

function lerpLms(a: Lms, b: Lms, t: number): Lms {
  return {
    L: a.L + (b.L - a.L) * t,
    M: a.M + (b.M - a.M) * t,
    S: a.S + (b.S - a.S) * t,
  };
}

function interpolateLms(table: LmsRow[], ageMonths: number): Lms {
  const age = Math.min(
    table[table.length - 1].month,
    Math.max(table[0].month, ageMonths),
  );
  const lower = table.find((row) => row.month === Math.floor(age));
  const upper = table.find((row) => row.month === Math.ceil(age));
  if (!lower || !upper)
    throw new Error(`Missing LMS rows near age ${ageMonths}`);
  return lerpLms(lower, upper, age - lower.month);
}

/** LMS between the 0.5 cm rows of a weight-for-length/height table; null outside the table. */
function lmsAtCm(table: LmsCmRow[], cm: number): Lms | null {
  const first = table[0].cm;
  const last = table[table.length - 1].cm;
  if (cm < first || cm > last) return null;
  const i = Math.min(Math.floor((cm - first) / 0.5), table.length - 2);
  return lerpLms(table[i], table[i + 1], (cm - table[i].cm) / 0.5);
}

/** LMS z-score (WHO Child Growth Standards). */
export function lmsZScore(measurement: number, lms: Lms): number {
  const { L, M, S } = lms;
  if (measurement <= 0 || M <= 0 || S <= 0) {
    throw new Error("Invalid measurement or LMS parameters");
  }
  if (L === 0) {
    return Math.log(measurement / M) / S;
  }
  return (Math.pow(measurement / M, L) - 1) / (L * S);
}

/** Measurement that sits exactly at z SD. */
export function lmsValueAt(lms: Lms, z: number): number {
  const { L, M, S } = lms;
  return L === 0 ? M * Math.exp(S * z) : M * Math.pow(1 + L * S * z, 1 / L);
}

/**
 * WHO "restricted" z-score for weight-based indicators (BB/U, BB/TB, IMT/U):
 * beyond ±3 SD the distance is counted in fixed 2-to-3 SD steps,
 * as WHO Anthro and AnthroPlus do.
 */
export function whoZScore(measurement: number, lms: Lms): number {
  const z = lmsZScore(measurement, lms);
  if (z > 3) {
    const sd3 = lmsValueAt(lms, 3);
    return 3 + (measurement - sd3) / (sd3 - lmsValueAt(lms, 2));
  }
  if (z < -3) {
    const sd3 = lmsValueAt(lms, -3);
    return -3 + (measurement - sd3) / (lmsValueAt(lms, -2) - sd3);
  }
  return z;
}

function status(
  code: string,
  label: string,
  severity: StatusSeverity,
  tone: StatusTone,
  zScore: number,
): IndicatorStatus {
  return { code, label, severity, tone, zScore };
}

/** TB/U: Permenkes 2/2020 for 0-60 months (with a "tinggi" band); Riskesdas 2018 (WHO 2007) for 5+ years. */
function classifyHfa(z: number, underFive: boolean): IndicatorStatus {
  if (z < -3)
    return status(
      "hfa_severe",
      "Sangat Pendek — Butuh Penanganan Segera",
      3,
      "urgent",
      z,
    );
  if (z < -2)
    return status("hfa_stunted", "Pendek — Perlu Perhatian", 2, "attention", z);
  if (!underFive || z <= 3)
    return status("hfa_normal", "Normal — Pertumbuhan Baik", 0, "ok", z);
  return status("hfa_tall", "Tinggi", 0, "neutral", z);
}

/** BB/U, Permenkes 2/2020: above +1 SD is only a risk flag, confirmed with BB/TB or IMT/U. */
function classifyWfa(z: number): IndicatorStatus {
  if (z < -3)
    return status(
      "wfa_severe",
      "Sangat Kurang — Butuh Penanganan Segera",
      3,
      "urgent",
      z,
    );
  if (z < -2)
    return status("wfa_under", "Kurang — Perlu Perhatian", 2, "attention", z);
  if (z <= 1) return status("wfa_normal", "Normal — Berat Baik", 0, "ok", z);
  return status(
    "wfa_risk_over",
    "Risiko Berat Badan Lebih — Lihat BB/TB",
    1,
    "neutral",
    z,
  );
}

/**
 * BB/PB-BB/TB and IMT/U, Permenkes 2/2020: 0-60 months has a "berisiko gizi lebih" band;
 * IMT/U 5-18 years does not. `prefix` names the index in the code ("bmi_thin", "wfh_thin").
 */
function classifyWeightForHeight(
  z: number,
  underFive: boolean,
  prefix: "bmi" | "wfh",
): IndicatorStatus {
  if (z < -3)
    return status(
      `${prefix}_severe_thin`,
      "Gizi Buruk — Segera ke Puskesmas",
      3,
      "urgent",
      z,
    );
  if (z < -2)
    return status(
      `${prefix}_thin`,
      "Gizi Kurang — Perlu Perhatian",
      2,
      "attention",
      z,
    );
  if (z <= 1)
    return status(`${prefix}_normal`, "Gizi Baik (Normal)", 0, "ok", z);
  if (underFive && z <= 2)
    return status(
      `${prefix}_risk_over`,
      "Berisiko Gizi Lebih",
      1,
      "attention",
      z,
    );
  if (z <= (underFive ? 3 : 2))
    return status(
      `${prefix}_over`,
      "Gizi Lebih — Perlu Perhatian",
      2,
      "attention",
      z,
    );
  return status(
    `${prefix}_obese`,
    "Obesitas — Konsultasikan ke Puskesmas",
    3,
    "urgent",
    z,
  );
}

/**
 * WHO standards use length (lying) under 24 months and height (standing) from 24 months.
 * Measured the other way: +0.7 cm for a child under 2 standing, -0.7 cm for a child 2+ lying.
 */
export function heightAdjustment(
  ageMonths: number,
  position?: MeasurePosition,
): number {
  if (position === "standing" && ageMonths < 24) return 0.7;
  if (position === "lying" && ageMonths >= 24) return -0.7;
  return 0;
}

export function bodyMassIndex(weightKg: number, heightCm: number): number {
  const m = heightCm / 100;
  return weightKg / (m * m);
}

export function calculateGrowth(input: {
  ageMonths: number;
  weightKg: number;
  heightCm: number;
  sex: Sex;
  /** Leave out when the child was measured the WHO way for its age. */
  position?: MeasurePosition;
}): GrowthResult {
  const { ageMonths, weightKg, sex } = input;
  if (ageMonths < 0 || ageMonths > MAX_AGE_MONTHS) {
    throw new Error(`Age must be 0-${MAX_AGE_MONTHS} months`);
  }
  const boy = sex === "male";
  const isUnderFive = ageMonths <= UNDER_FIVE_MAX_MONTHS;
  const heightAdjustCm = heightAdjustment(ageMonths, input.position);
  const heightCm = input.heightCm + heightAdjustCm;

  const bmi = bodyMassIndex(weightKg, heightCm);
  const bmiLms = interpolateLms(boy ? bfa_boys : bfa_girls, ageMonths);
  const bmiStatus = classifyWeightForHeight(
    whoZScore(bmi, bmiLms),
    isUnderFive,
    "bmi",
  );
  const hfaLms = interpolateLms(boy ? hfa_boys : hfa_girls, ageMonths);
  const hfa = classifyHfa(lmsZScore(heightCm, hfaLms), isUnderFive);
  // WHO flagging system (Anthro / AnthroPlus)
  let implausible = Math.abs(bmiStatus.zScore) > 5 || Math.abs(hfa.zScore) > 6;

  let under5: UnderFiveIndicators | null = null;
  if (isUnderFive) {
    const wfaLms = interpolateLms(boy ? wfa_boys : wfa_girls, ageMonths);
    const wfa = classifyWfa(whoZScore(weightKg, wfaLms));
    const wfhTable =
      ageMonths < 24
        ? boy
          ? wfl_boys
          : wfl_girls
        : boy
          ? wfh_boys
          : wfh_girls;
    const wfhLms = lmsAtCm(wfhTable, heightCm);
    const wfh = wfhLms
      ? classifyWeightForHeight(whoZScore(weightKg, wfhLms), true, "wfh")
      : null;
    implausible ||=
      wfa.zScore < -6 ||
      wfa.zScore > 5 ||
      (wfh !== null && Math.abs(wfh.zScore) > 5);
    under5 = {
      wfa,
      wfh,
      weightKgNormal: wfaLms.M,
      weightDiffKg: weightKg - wfaLms.M,
      wfhWeightNormal: wfhLms?.M ?? null,
    };
  }

  // Most severe indicator leads. Ties: under 5, TB/U first (stunting focus), then BB/TB, which
  // Permenkes uses to diagnose wasting; 5+ years, IMT/U first (Permenkes' index for that age).
  type Candidate = [IndicatorStatus, GrowthResult["primarySource"]];
  const candidates: Array<
    [IndicatorStatus | null, GrowthResult["primarySource"]]
  > = under5
    ? [
        [hfa, "hfa"],
        [under5.wfh, "wfh"],
        [bmiStatus, "bmi"],
        [under5.wfa, "wfa"],
      ]
    : [
        [bmiStatus, "bmi"],
        [hfa, "hfa"],
      ];
  const [primary, primarySource] = candidates
    .filter((c): c is Candidate => c[0] !== null)
    .reduce((best, next) =>
      next[0].severity > best[0].severity ? next : best,
    );

  return {
    ageMonths,
    sex,
    weightKg,
    heightCm,
    heightAdjustCm,
    standard: isUnderFive ? "WHO 2006" : "WHO 2007",
    bmi,
    bmiNormal: bmiLms.M,
    bmiStatus,
    hfa,
    heightCmNormal: hfaLms.M,
    heightDiffCm: heightCm - hfaLms.M,
    under5,
    primary,
    primarySource,
    implausible,
  };
}

export type AdultStatus = Omit<IndicatorStatus, "zScore"> & {
  /** WHO's risk of comorbidities for the class (TRS 894, table 2.1). */
  risk: string;
};

export type AdultResult = {
  ageYears: number;
  weightKg: number;
  heightCm: number;
  /** BMI rounded to 1 decimal: the value shown and the value classified. */
  bmi: number;
  status: AdultStatus;
  /** Weights that keep BMI within 18.5-24.9 at this height. */
  normalWeightKg: [number, number];
  /** Highest WHO public health action point for Asian populations passed (23.0 or 27.5). */
  asiaActionPoint: 23 | 27.5 | null;
};

/** WHO adult BMI classes (TRS 894, 2000), age-independent and the same for both sexes. */
function classifyAdultBmi(bmi: number): AdultStatus {
  const s = (
    code: string,
    label: string,
    severity: StatusSeverity,
    tone: StatusTone,
    risk: string,
  ) => ({
    code,
    label,
    severity,
    tone,
    risk,
  });
  if (bmi < 18.5)
    return s(
      "adult_under",
      "Berat Badan Kurang",
      2,
      "attention",
      "Rendah, tetapi risiko masalah klinis lain meningkat",
    );
  if (bmi < 25) return s("adult_normal", "Normal", 0, "ok", "Rata-rata");
  if (bmi < 30)
    return s(
      "adult_preobese",
      "Pra-obesitas (Berat Badan Lebih)",
      2,
      "attention",
      "Meningkat",
    );
  if (bmi < 35)
    return s("adult_obese1", "Obesitas Kelas I", 3, "urgent", "Sedang");
  if (bmi < 40)
    return s("adult_obese2", "Obesitas Kelas II", 3, "urgent", "Berat");
  return s("adult_obese3", "Obesitas Kelas III", 3, "urgent", "Sangat berat");
}

export function calculateAdult(input: {
  ageYears: number;
  weightKg: number;
  heightCm: number;
}): AdultResult {
  const { ageYears, weightKg, heightCm } = input;
  if (ageYears < ADULT_MIN_YEARS)
    throw new Error(`Adults start at ${ADULT_MIN_YEARS} years`);
  // ponytail: WHO's table reads 18.50-24.99; classifying the 1-decimal value keeps label and shown number in agreement.
  const bmi = Math.round(bodyMassIndex(weightKg, heightCm) * 10) / 10;
  const m2 = (heightCm / 100) ** 2;
  return {
    ageYears,
    weightKg,
    heightCm,
    bmi,
    status: classifyAdultBmi(bmi),
    normalWeightKg: [
      Math.ceil(18.5 * m2 * 10) / 10,
      Math.floor(24.9 * m2 * 10) / 10,
    ],
    asiaActionPoint: bmi >= 27.5 ? 27.5 : bmi >= 23 ? 23 : null,
  };
}

/** "2 tahun 3 bulan" label for a month count. */
export function formatAge(ageMonths: number): string {
  const years = Math.floor(ageMonths / 12);
  const months = ageMonths % 12;
  if (years === 0) return `${months} bulan`;
  return months === 0 ? `${years} tahun` : `${years} tahun ${months} bulan`;
}
