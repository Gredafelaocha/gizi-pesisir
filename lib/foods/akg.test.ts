import { describe, expect, it } from "vitest";

import { dailyNeed } from "@/lib/foods/akg";
import { akg_female, akg_male } from "@/lib/foods/akg-table";

const years = (n: number) => n * 12;

describe("dailyNeed (AKG 2019)", () => {
  it("uses the infant and young child rows by month", () => {
    expect(dailyNeed(3, "male").group).toBe("0 – 5 bulan");
    expect(dailyNeed(8, "female").energyKcal).toBe(800);
    expect(dailyNeed(12, "male").energyKcal).toBe(1350);
    expect(dailyNeed(47, "male").energyKcal).toBe(1350);
    expect(dailyNeed(48, "male").energyKcal).toBe(1400);
    expect(dailyNeed(119, "female").proteinG).toBe(40);
  });

  it("splits by sex from 10 years", () => {
    expect(dailyNeed(years(10), "male").energyKcal).toBe(2000);
    expect(dailyNeed(years(10), "female").energyKcal).toBe(1900);
    expect(dailyNeed(years(12) + 11, "female").proteinG).toBe(55);
  });

  it("covers adults up to the 80+ row", () => {
    expect(dailyNeed(years(25), "male").energyKcal).toBe(2650);
    expect(dailyNeed(years(25), "female").energyKcal).toBe(2250);
    expect(dailyNeed(years(80), "female").group).toBe("65 – 80 tahun");
    expect(dailyNeed(years(81), "female").group).toBe("80+ tahun");
    for (let y = 0; y <= 110; y++) {
      expect(dailyNeed(years(y), "male")).toBeDefined();
      expect(dailyNeed(years(y), "female")).toBeDefined();
    }
  });

  it("keeps the published table complete", () => {
    expect(akg_male).toHaveLength(8);
    expect(akg_female).toHaveLength(8);
  });
});
