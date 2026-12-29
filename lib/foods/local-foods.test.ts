import { describe, expect, it } from "vitest";

import {
  foodsForAge,
  getAdultAdvice,
  getFeedingAdvice,
  localFoods,
} from "@/lib/foods/local-foods";
import {
  calculateAdult,
  calculateGrowth,
  type Sex,
} from "@/lib/growth/growth-calculator";
import { bibliography, REF } from "@/lib/references";

/** Weight that gives this BMI at this height. */
const weightFor = (bmi: number, heightCm: number) =>
  bmi * (heightCm / 100) ** 2;
const child = (
  ageMonths: number,
  weightKg: number,
  heightCm: number,
  sex: Sex = "male",
) => calculateGrowth({ ageMonths, weightKg, heightCm, sex });

describe("feeding advice", () => {
  const text = (advice: { points: { text: string }[] }) =>
    advice.points.map((p) => p.text).join(" ");

  it("keeps babies under 6 months on breast milk only", () => {
    expect(getFeedingAdvice(child(3, 6.4, 61.4)).points[0].text).toMatch(
      /ASI saja/,
    );
    expect(foodsForAge(3).every((food) => food.fromMonths <= 6)).toBe(true);
  });

  it("offers protein, fruit, and vegetables from 6 months", () => {
    const ids = foodsForAge(6).map((food) => food.id);
    for (const id of [
      "ikan-laut",
      "telur-ayam-kampung",
      "kacang-hijau",
      "daun-kelor",
      "buah",
    ]) {
      expect(ids).toContain(id);
    }
  });

  it("adds age-only foods from 12 months", () => {
    expect(foodsForAge(8).map((food) => food.id)).not.toContain("rumput-laut");
    expect(foodsForAge(12).map((food) => food.id)).toContain("rumput-laut");
  });

  it("gives WHO meal frequency for 6-23 months", () => {
    expect(text(getFeedingAdvice(child(7, 7.5, 68)))).toMatch(
      /2–3 kali sehari/,
    );
    expect(text(getFeedingAdvice(child(15, 10, 78)))).toMatch(
      /3–4 kali sehari/,
    );
  });

  it("tailors advice to the growth status", () => {
    const thin = getFeedingAdvice(child(96, 21.2, 128)); // BMI ~12.9: gizi kurang
    expect(text(thin)).toMatch(/lauk pauk kaya protein/);
    expect(text(thin)).toMatch(/ke Puskesmas/);
    expect(text(thin)).not.toMatch(/Posyandu/);
    const heavy = getFeedingAdvice(child(96, 33.6, 128)); // BMI ~20.5: obesitas
    expect(text(heavy)).toMatch(/Jangan diet ketat/);
    expect(heavy.points[0].text).toMatch(/Puskesmas/);
    expect(text(getFeedingAdvice(child(36, 14, 96)))).toMatch(/250 g/);
    expect(text(getFeedingAdvice(child(130, 30, 140)))).toMatch(/400 g/);
  });

  it("tailors adult advice to the WHO class", () => {
    const adult = (bmi: number) =>
      calculateAdult({
        ageYears: 40,
        weightKg: weightFor(bmi, 160),
        heightCm: 160,
      });
    expect(text(getAdultAdvice(adult(17)))).toMatch(/18,5/);
    expect(text(getAdultAdvice(adult(24)))).toMatch(/penduduk Asia/);
    expect(text(getAdultAdvice(adult(21)))).not.toMatch(/penduduk Asia/);
    expect(text(getAdultAdvice(adult(32)))).toMatch(/tekanan darah/);
    expect(text(getAdultAdvice(adult(27)))).not.toMatch(/tekanan darah/);
  });
});

describe("sources", () => {
  const listed = new Set(bibliography.map((ref) => ref.url));

  it("cite a listed source for every advice point and food", () => {
    const adults = [17, 22, 24, 27, 32].map((bmi) =>
      getAdultAdvice(
        calculateAdult({
          ageYears: 30,
          weightKg: weightFor(bmi, 160),
          heightCm: 160,
        }),
      ),
    );
    const kids = [
      child(3, 6.4, 61.4),
      child(8, 6.0, 64),
      child(30, 12.5, 90),
      child(96, 33.6, 128),
    ].map(getFeedingAdvice);
    for (const advice of [...adults, ...kids]) {
      for (const point of advice.points)
        expect(listed.has(point.source.url)).toBe(true);
    }
    for (const food of localFoods) {
      expect(food.sources.length).toBeGreaterThan(0);
      for (const source of food.sources)
        expect(listed.has(source.url)).toBe(true);
    }
  });

  it("lists each reference once with a year and a link", () => {
    expect(listed.size).toBe(Object.keys(REF).length);
    for (const ref of bibliography) {
      expect(ref.citation).toMatch(/\((\d{4}[a-z]?(, \d{1,2} \w+)?|t\.t\.)\)/);
      expect(ref.url).toMatch(/^https?:\/\//);
    }
  });
});
