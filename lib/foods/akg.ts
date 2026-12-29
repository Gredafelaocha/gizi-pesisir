import {
  akg_all,
  akg_female,
  akg_male,
  type DailyNeed,
} from "@/lib/foods/akg-table";
import type { Sex } from "@/lib/growth/growth-calculator";

export type { DailyNeed };

// Oldest age of each AKG 2019 row: 0–5 bln, 6–11 bln, 1–3, 4–6, 7–9 tahun (months),
// then 10–12, 13–15, 16–18, 19–29, 30–49, 50–64, 65–80, 80+ tahun (years).
const CHILD_MAX_MONTHS = [5, 11, 47, 83, 119];
const MAX_YEARS = [12, 15, 18, 29, 49, 64, 80, Infinity];

/** AKG 2019 group for an age in completed months; split by sex from 10 years. */
export function dailyNeed(ageMonths: number, sex: Sex): DailyNeed {
  const child = CHILD_MAX_MONTHS.findIndex((max) => ageMonths <= max);
  if (child >= 0) return akg_all[child];
  const years = Math.floor(ageMonths / 12);
  const rows = sex === "male" ? akg_male : akg_female;
  return rows[MAX_YEARS.findIndex((max) => years <= max)];
}
