/**
 * TKPI 2017 (Kemenkes), per 100 g edible portion:
 * [TKPI code, name, kcal, protein g, fat g, carbohydrate g, calcium mg, iron mg].
 */
const TKPI = {
  nasi: ["AP001", "Nasi", 180, 3.0, 0.3, 39.8, 25, 0.4],
  "tepung-beras": ["AP004", "Tepung beras", 353, 7.0, 0.5, 80.0, 5, 0.8],
  jagung: ["AR015", "Jagung muda pipil", 147, 5.1, 0.7, 31.5, 6, 1.1],
  ubi: ["BR028", "Ubi jalar kuning", 119, 0.5, 0.4, 25.1, 30, 0.4],
  "kacang-hijau": ["CP005", "Kacang hijau rebus", 109, 8.7, 0.5, 18.3, 95, 1.5],
  tempe: ["CP077", "Tempe", 201, 20.8, 8.8, 13.5, 155, 4.0],
  kelor: ["DR038", "Daun kelor", 92, 5.1, 1.6, 14.3, 1077, 6.0],
  bayam: ["DP002", "Bayam rebus", 23, 1.2, 0.6, 3.7, 150, 0.5],
  kangkung: ["DR100", "Kangkung", 28, 3.4, 0.7, 3.9, 67, 2.3],
  "kacang-panjang": ["DR097", "Kacang panjang", 31, 2.3, 0.1, 5.3, 60, 0.6],
  labu: ["DR122", "Labu kuning", 51, 1.7, 0.5, 10.0, 40, 0.7],
  "rumput-laut": ["DR140", "Rumput laut", 41, 1.4, 0.3, 8.1, 80, 1.6],
  tomat: ["DR161", "Tomat", 24, 1.3, 0.5, 4.7, 8, 0.6],
  mangga: ["ER054", "Mangga", 52, 0.7, 0.0, 12.3, 20, 1.0],
  pisang: ["ER081", "Pisang kepok", 109, 0.8, 0.5, 26.3, 10, 0.5],
  kuda: ["FR022", "Daging kuda", 113, 18.1, 4.1, 0.9, 10, 2.7],
  bandeng: ["GR007", "Ikan bandeng", 123, 20.0, 4.8, 0.0, 20, 2.0],
  layang: ["GR039", "Ikan layang", 109, 22.0, 1.7, 0.0, 50, 2.0],
  kembung: ["GR050", "Ikan kembung", 125, 21.3, 3.4, 2.2, 136, 0.8],
  tembang: ["GR065", "Ikan tembang", 204, 16.0, 15.0, 0.0, 20, 2.0],
  teri: ["GR068", "Ikan teri segar", 74, 10.3, 1.4, 4.1, 972, 3.9],
  udang: ["GR084", "Udang", 91, 21.0, 0.2, 0.1, 136, 8.0],
  telur: ["HR001", "Telur ayam kampung", 174, 10.8, 14.0, 1.2, 68, 4.9],
  "minyak-kelapa": ["KR011", "Minyak kelapa", 870, 1.0, 98.0, 0.0, 0, 0.0],
  santan: ["KP003", "Santan encer", 122, 2.0, 10.0, 7.6, 25, 0.1],
  "bawang-merah": ["NR007", "Bawang merah", 46, 1.5, 0.3, 9.2, 36, 0.8],
  "bawang-putih": ["NR008", "Bawang putih", 112, 4.5, 0.2, 23.1, 42, 1.0],
} as const;

export type FoodId = keyof typeof TKPI;
export const FOOD_IDS = Object.keys(TKPI) as [FoodId, ...FoodId[]];

export type Nutrition = {
  energy: number;
  protein: number;
  fat: number;
  carb: number;
  calcium: number;
  iron: number;
};

export const foodName = (id: FoodId): string => TKPI[id][1];

/** Total nutrients of weighed foods, divided over the servings. */
export function nutritionOf(
  items: { food: FoodId; g: number }[],
  servings = 1,
): Nutrition {
  const sum = (column: 2 | 3 | 4 | 5 | 6 | 7) =>
    items.reduce(
      (total, { food, g }) => total + (TKPI[food][column] * g) / 100,
      0,
    ) / servings;
  return {
    energy: sum(2),
    protein: sum(3),
    fat: sum(4),
    carb: sum(5),
    calcium: sum(6),
    iron: sum(7),
  };
}
