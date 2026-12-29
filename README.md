# Gizi Pesisir Pabiringa dan Biringkassi

Kalkulator status gizi standar WHO (balita, anak 5–12 tahun, dewasa), panduan MPASI, dan saran pangan lokal Kelurahan Pabiringa dan Biringkassi, Jeneponto.

https://gizi-pesisir.vercel.app

## Fitur

- Kalkulator balita 0–60 bulan (BB/U, PB/U atau TB/U, BB/PB atau BB/TB, IMT/U) standar WHO 2006
- Kalkulator anak 5–12 tahun (IMT/U dan TB/U) standar WHO 2007 dan dewasa 19+ tahun (IMT WHO dan titik tindakan Asia)
- Kebutuhan gizi harian (AKG 2019), saran makan, dan pangan lokal lengkap dengan daftar pustaka APA 7
- 25 menu pesisir berbahan lokal Pabiringa dan Biringkassi per kelompok usia, dengan nilai gizi per porsi dari TKPI 2017
- Dapat dipakai tanpa internet setelah dibuka sekali (PWA)

## Struktur

| Lokasi                      | Isi                                                      |
| --------------------------- | -------------------------------------------------------- |
| `app/`                      | Halaman Next.js App Router, layout, manifest, dan PWA SW |
| `components/`               | Komponen tata letak, kalkulator, resep, dan pustaka      |
| `lib/growth/`               | Rumus z-score WHO, klasifikasi, dan tabel LMS            |
| `lib/foods/`                | Pangan lokal, saran makan, tabel TKPI, dan AKG 2019      |
| `lib/recipes/`              | Skema, tipe, validasi, dan rekomendasi resep MPASI       |
| `lib/references.ts`         | Daftar sumber (APA 7)                                    |
| `lib/strings.ts`            | Seluruh teks antarmuka                                   |
| `content/recipes.seed.json` | Data resep MPASI                                         |
| `public/`                   | Ikon PWA dan logo                                        |
| `scripts/`                  | Validasi data resep                                      |

## Menjalankan di komputer

```bash
pnpm install
pnpm dev
```

Lalu buka `http://localhost:3000`. Pemeriksaan: `pnpm check` (format, lint, typecheck, tes, dan validasi resep).
