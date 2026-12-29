import { describe, expect, it } from "vitest";

import {
  calculateAdult,
  calculateGrowth,
  formatAge,
  lmsValueAt,
  lmsZScore,
  whoZScore,
  type Sex,
} from "@/lib/growth/growth-calculator";
import { bfa_boys } from "@/lib/growth/who-lms-tables/bfa-boys";
import { bfa_girls } from "@/lib/growth/who-lms-tables/bfa-girls";
import { hfa_boys } from "@/lib/growth/who-lms-tables/hfa-boys";
import { hfa_girls } from "@/lib/growth/who-lms-tables/hfa-girls";
import { wfa_boys } from "@/lib/growth/who-lms-tables/wfa-boys";
import { wfh_girls, wfl_boys } from "@/lib/growth/who-lms-tables/wflh";

/** Weight that gives this BMI at this height. */
const weightFor = (bmi: number, heightCm: number) =>
  bmi * (heightCm / 100) ** 2;
const child = (
  ageMonths: number,
  weightKg: number,
  heightCm: number,
  sex: Sex = "male",
) => calculateGrowth({ ageMonths, weightKg, heightCm, sex });
const months = (n: number) => Array.from({ length: n + 1 }, (_, i) => i);

describe("lmsZScore", () => {
  it("returns ~0 for median weight of newborn boy", () => {
    const row = wfa_boys.find((r) => r.month === 0)!;
    expect(Math.abs(lmsZScore(row.M, row))).toBeLessThan(0.001);
  });

  it("flags severe underweight for very low newborn boy weight", () => {
    const result = child(0, 2.0, 49.9);
    expect(result.under5!.wfa.severity).toBeGreaterThanOrEqual(2);
    expect(result.under5!.wfa.tone).toMatch(/urgent|attention/);
  });
});

describe("WHO tables", () => {
  it("IMT/U and TB/U cover every month from 0 to 155", () => {
    for (const table of [bfa_boys, bfa_girls, hfa_boys, hfa_girls]) {
      expect(table.map((r) => r.month)).toEqual(months(155));
    }
  });

  it("reproduce WHO 2007 published SD values", () => {
    // bmi-boys-z-who-2007-exp.xlsx, month 96: SD2neg 13.302, SD1 17.437, SD2 19.675
    expect(lmsValueAt(bfa_boys[96], -2)).toBeCloseTo(13.302, 2);
    expect(lmsValueAt(bfa_boys[96], 1)).toBeCloseTo(17.437, 2);
    expect(lmsValueAt(bfa_boys[96], 2)).toBeCloseTo(19.675, 2);
    expect(lmsValueAt(bfa_girls[155], 1)).toBeCloseTo(21.719, 2);
    // hfa-boys-z-who-2007-exp.xlsx, month 96: SD2neg 115.969, SD0 127.265, SD2 138.561
    expect(lmsValueAt(hfa_boys[96], -2)).toBeCloseTo(115.969, 2);
    expect(lmsValueAt(hfa_boys[96], 2)).toBeCloseTo(138.561, 2);
    expect(hfa_girls[155].M).toBeCloseTo(156.01, 3);
  });

  it("reproduce WHO 2006 weight-for-length/height SD values", () => {
    // wfl_boys_0-to-2-years_zscores.xlsx, 75 cm: SD2neg 8.1, SD0 9.5, SD2 11.3 (1 decimal)
    const boys75 = wfl_boys.find((r) => r.cm === 75)!;
    expect(lmsValueAt(boys75, -2)).toBeCloseTo(8.1, 1);
    expect(lmsValueAt(boys75, 2)).toBeCloseTo(11.3, 1);
    // wfh_girls_2-to-5-years_zscores.xlsx, 100 cm: SD2neg 12.8, SD0 15.2, SD2 18.4
    const girls100 = wfh_girls.find((r) => r.cm === 100)!;
    expect(lmsValueAt(girls100, -2)).toBeCloseTo(12.8, 1);
    expect(lmsValueAt(girls100, 2)).toBeCloseTo(18.4, 1);
  });

  it("interpolates between 0.5 cm rows like WHO's 0.1 cm table", () => {
    // wfl-boys-zscore-expanded-table.xlsx, 80.3 cm: SD2neg 8.938, SD2 12.464
    expect(child(12, 8.938, 80.3).under5!.wfh!.zScore).toBeCloseTo(-2, 2);
    expect(child(12, 12.464, 80.3).under5!.wfh!.zScore).toBeCloseTo(2, 2);
  });

  it("uses WHO restricted z beyond +3 SD", () => {
    const row = bfa_boys[96];
    const sd3 = lmsValueAt(row, 3);
    expect(whoZScore(sd3 + (sd3 - lmsValueAt(row, 2)), row)).toBeCloseTo(4, 6);
  });
});

describe("balita (0-60 months)", () => {
  // Boy, 12 months, 75 cm: weight at a given BB/PB z-score (restricted beyond ±3)
  const boys75 = wfl_boys.find((r) => r.cm === 75)!;
  const weightAtZ = (z: number) => {
    if (Math.abs(z) <= 3) return lmsValueAt(boys75, z);
    const s = Math.sign(z);
    const sd3 = lmsValueAt(boys75, 3 * s);
    return sd3 + (Math.abs(z) - 3) * (sd3 - lmsValueAt(boys75, 2 * s));
  };
  const wfh = (z: number) => child(12, weightAtZ(z), 75).under5!.wfh!;

  it("classifies BB/PB with the Permenkes bands", () => {
    expect(wfh(-3.5).code).toBe("wfh_severe_thin");
    expect(wfh(-2.5).code).toBe("wfh_thin");
    expect(wfh(0).code).toBe("wfh_normal");
    expect(wfh(1.5).code).toBe("wfh_risk_over");
    expect(wfh(2.5).code).toBe("wfh_over");
    expect(wfh(3.5).code).toBe("wfh_obese");
    expect(wfh(3.5).zScore).toBeCloseTo(3.5, 6);
  });

  it("switches from length to height table at 24 months and skips heights off the table", () => {
    expect(child(23, 11, 70).under5!.wfh).not.toBeNull(); // weight-for-length starts at 45 cm
    expect(child(30, 9, 63).under5!.wfh).toBeNull(); // weight-for-height starts at 65 cm
    expect(child(1, 3, 44).under5!.wfh).toBeNull();
  });

  it("leads with BB/TB when wasting is the worst finding", () => {
    const result = child(12, weightAtZ(-2.5), 75);
    expect(result.hfa.severity).toBe(0);
    expect(result.primarySource).toBe("wfh");
  });

  it("0-5 years: IMT/U bands with berisiko gizi lebih", () => {
    // girls 36 months: SD1 16.8, SD2 18.4, SD3 20.3
    const girl3y = (bmi: number) =>
      child(36, weightFor(bmi, 95), 95, "female").bmiStatus.code;
    expect(girl3y(15.4)).toBe("bmi_normal");
    expect(girl3y(17.6)).toBe("bmi_risk_over");
    expect(girl3y(19.5)).toBe("bmi_over");
    expect(girl3y(21.5)).toBe("bmi_obese");
  });

  it("marks stunting and very tall children", () => {
    expect(child(12, 9.5, lmsValueAt(hfa_boys[12], -2.5)).hfa.code).toBe(
      "hfa_stunted",
    );
    expect(child(12, 9.5, lmsValueAt(hfa_boys[12], -3.5)).hfa.code).toBe(
      "hfa_severe",
    );
    expect(child(36, 16, lmsValueAt(hfa_boys[36], 3.5)).hfa.code).toBe(
      "hfa_tall",
    );
  });

  it("emphasizes the most severe indicator", () => {
    const result = child(24, 8, 78, "female");
    const u5 = result.under5!;
    expect(result.primary.severity).toBe(
      Math.max(
        u5.wfa.severity,
        result.hfa.severity,
        result.bmiStatus.severity,
        u5.wfh?.severity ?? 0,
      ),
    );
  });

  it("returns WHO medians and child differences", () => {
    const result = child(12, 10.2, 75.5, "female");
    const u5 = result.under5!;
    expect(u5.weightDiffKg).toBeCloseTo(result.weightKg - u5.weightKgNormal, 6);
    expect(result.heightDiffCm).toBeCloseTo(
      result.heightCm - result.heightCmNormal,
      6,
    );
    expect(u5.wfhWeightNormal).toBeGreaterThan(0);
    expect(result.bmi).toBeCloseTo(10.2 / 0.755 ** 2, 6);
  });

  it("corrects height by 0.7 cm when measured the other way", () => {
    const at = (ageMonths: number, position?: "lying" | "standing") =>
      calculateGrowth({
        ageMonths,
        weightKg: 11,
        heightCm: 80,
        sex: "male",
        position,
      });
    expect(at(18, "standing").heightCm).toBeCloseTo(80.7, 6);
    expect(at(18, "lying").heightAdjustCm).toBe(0);
    expect(at(30, "lying").heightCm).toBeCloseTo(79.3, 6);
    expect(at(30).heightAdjustCm).toBe(0);
    expect(at(18, "standing").bmi).toBeCloseTo(11 / 0.807 ** 2, 6);
  });

  it("flags implausible measurements", () => {
    expect(child(24, 40, 87).implausible).toBe(true);
    expect(child(12, 9.5, 75).implausible).toBe(false);
  });
});

describe("anak (61-155 months)", () => {
  const boy8y = (bmi: number, heightCm = 125) =>
    child(96, weightFor(bmi, heightCm), heightCm);

  it("IMT/U: WHO 2007 bands without a risk band", () => {
    expect(boy8y(12.0).bmiStatus.code).toBe("bmi_severe_thin");
    expect(boy8y(13.0).bmiStatus.code).toBe("bmi_thin");
    expect(boy8y(15.7).bmiStatus.code).toBe("bmi_normal");
    expect(boy8y(18.5).bmiStatus.code).toBe("bmi_over");
    expect(boy8y(21.0).bmiStatus.code).toBe("bmi_obese");
  });

  it("TB/U: Riskesdas bands, no upper band", () => {
    const at = (z: number) => boy8y(15.7, lmsValueAt(hfa_boys[96], z)).hfa.code;
    expect(at(-3.5)).toBe("hfa_severe");
    expect(at(-2.5)).toBe("hfa_stunted");
    expect(at(0)).toBe("hfa_normal");
    expect(at(3.5)).toBe("hfa_normal");
  });

  it("leads with IMT/U on a tie", () => {
    const result = boy8y(13.0, lmsValueAt(hfa_boys[96], -2.5));
    expect(result.hfa.severity).toBe(result.bmiStatus.severity);
    expect(result.primarySource).toBe("bmi");
  });

  it("switches standard between 60 and 61 months", () => {
    const at = (ageMonths: number) => child(ageMonths, 18, 108, "female");
    expect(at(60).standard).toBe("WHO 2006");
    expect(at(60).under5).not.toBeNull();
    expect(at(61).standard).toBe("WHO 2007");
    expect(at(61).under5).toBeNull();
    expect(at(61).hfa.code).toBe("hfa_normal");
  });

  it("accepts 12 years 11 months and rejects older", () => {
    expect(child(155, 40, 150).standard).toBe("WHO 2007");
    expect(() => child(156, 40, 150)).toThrow();
  });
});

describe("dewasa (WHO adult BMI)", () => {
  const adult = (bmi: number, heightCm = 160) =>
    calculateAdult({
      ageYears: 35,
      weightKg: weightFor(bmi, heightCm),
      heightCm,
    });

  it("uses the WHO classes", () => {
    expect(adult(17).status.code).toBe("adult_under");
    expect(adult(22).status.code).toBe("adult_normal");
    expect(adult(27).status.code).toBe("adult_preobese");
    expect(adult(32).status.code).toBe("adult_obese1");
    expect(adult(37).status.code).toBe("adult_obese2");
    expect(adult(42).status.code).toBe("adult_obese3");
  });

  it("classifies the 1-decimal BMI it shows", () => {
    const result = adult(24.96);
    expect(result.bmi).toBe(25);
    expect(result.status.code).toBe("adult_preobese");
  });

  it("gives the normal weight range and the Asian action points", () => {
    expect(adult(22).normalWeightKg).toEqual([47.4, 63.7]); // 160 cm: 18.5 x 2.56 = 47.36, 24.9 x 2.56 = 63.74
    expect(adult(22).asiaActionPoint).toBeNull();
    expect(adult(24).asiaActionPoint).toBe(23);
    expect(adult(28).asiaActionPoint).toBe(27.5);
  });

  it("rejects ages covered by WHO's 5-19 reference", () => {
    expect(() =>
      calculateAdult({ ageYears: 18, weightKg: 50, heightCm: 160 }),
    ).toThrow();
  });
});

describe("formatAge", () => {
  it("formats months as tahun/bulan", () => {
    expect(formatAge(5)).toBe("5 bulan");
    expect(formatAge(24)).toBe("2 tahun");
    expect(formatAge(155)).toBe("12 tahun 11 bulan");
  });
});
