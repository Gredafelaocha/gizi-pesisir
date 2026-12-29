// Permenkes No. 28 Tahun 2019 (AKG), Lampiran I, Tabel 1 (PDF pages 6-8), per person per day:
// https://jdih.kemkes.go.id/storage/documents/pdfs/2019permenkes028.pdf

export type DailyNeed = {
  group: string;
  energyKcal: number;
  proteinG: number;
  fatG: number;
  carbG: number;
  fiberG: number;
  waterMl: number;
};

/** Both sexes, 0-9 years. */
export const akg_all: DailyNeed[] = [
  {
    group: "0 – 5 bulan",
    energyKcal: 550,
    proteinG: 9,
    fatG: 31,
    carbG: 59,
    fiberG: 0,
    waterMl: 700,
  },
  {
    group: "6 – 11 bulan",
    energyKcal: 800,
    proteinG: 15,
    fatG: 35,
    carbG: 105,
    fiberG: 11,
    waterMl: 900,
  },
  {
    group: "1 – 3 tahun",
    energyKcal: 1350,
    proteinG: 20,
    fatG: 45,
    carbG: 215,
    fiberG: 19,
    waterMl: 1150,
  },
  {
    group: "4 – 6 tahun",
    energyKcal: 1400,
    proteinG: 25,
    fatG: 50,
    carbG: 220,
    fiberG: 20,
    waterMl: 1450,
  },
  {
    group: "7 – 9 tahun",
    energyKcal: 1650,
    proteinG: 40,
    fatG: 55,
    carbG: 250,
    fiberG: 23,
    waterMl: 1650,
  },
];

/** Laki-laki, 10 years and older. */
export const akg_male: DailyNeed[] = [
  {
    group: "10 – 12 tahun",
    energyKcal: 2000,
    proteinG: 50,
    fatG: 65,
    carbG: 300,
    fiberG: 28,
    waterMl: 1850,
  },
  {
    group: "13 – 15 tahun",
    energyKcal: 2400,
    proteinG: 70,
    fatG: 80,
    carbG: 350,
    fiberG: 34,
    waterMl: 2100,
  },
  {
    group: "16 – 18 tahun",
    energyKcal: 2650,
    proteinG: 75,
    fatG: 85,
    carbG: 400,
    fiberG: 37,
    waterMl: 2300,
  },
  {
    group: "19 – 29 tahun",
    energyKcal: 2650,
    proteinG: 65,
    fatG: 75,
    carbG: 430,
    fiberG: 37,
    waterMl: 2500,
  },
  {
    group: "30 – 49 tahun",
    energyKcal: 2550,
    proteinG: 65,
    fatG: 70,
    carbG: 415,
    fiberG: 36,
    waterMl: 2500,
  },
  {
    group: "50 – 64 tahun",
    energyKcal: 2150,
    proteinG: 65,
    fatG: 60,
    carbG: 340,
    fiberG: 30,
    waterMl: 2500,
  },
  {
    group: "65 – 80 tahun",
    energyKcal: 1800,
    proteinG: 64,
    fatG: 50,
    carbG: 275,
    fiberG: 25,
    waterMl: 1800,
  },
  {
    group: "80+ tahun",
    energyKcal: 1600,
    proteinG: 64,
    fatG: 45,
    carbG: 235,
    fiberG: 22,
    waterMl: 1600,
  },
];

/** Perempuan, 10 years and older. */
export const akg_female: DailyNeed[] = [
  {
    group: "10 – 12 tahun",
    energyKcal: 1900,
    proteinG: 55,
    fatG: 65,
    carbG: 280,
    fiberG: 27,
    waterMl: 1850,
  },
  {
    group: "13 – 15 tahun",
    energyKcal: 2050,
    proteinG: 65,
    fatG: 70,
    carbG: 300,
    fiberG: 29,
    waterMl: 2100,
  },
  {
    group: "16 – 18 tahun",
    energyKcal: 2100,
    proteinG: 65,
    fatG: 70,
    carbG: 300,
    fiberG: 29,
    waterMl: 2150,
  },
  {
    group: "19 – 29 tahun",
    energyKcal: 2250,
    proteinG: 60,
    fatG: 65,
    carbG: 360,
    fiberG: 32,
    waterMl: 2350,
  },
  {
    group: "30 – 49 tahun",
    energyKcal: 2150,
    proteinG: 60,
    fatG: 60,
    carbG: 340,
    fiberG: 30,
    waterMl: 2350,
  },
  {
    group: "50 – 64 tahun",
    energyKcal: 1800,
    proteinG: 60,
    fatG: 50,
    carbG: 280,
    fiberG: 25,
    waterMl: 2350,
  },
  {
    group: "65 – 80 tahun",
    energyKcal: 1550,
    proteinG: 58,
    fatG: 45,
    carbG: 230,
    fiberG: 22,
    waterMl: 1550,
  },
  {
    group: "80+ tahun",
    energyKcal: 1400,
    proteinG: 58,
    fatG: 40,
    carbG: 200,
    fiberG: 20,
    waterMl: 1400,
  },
];
