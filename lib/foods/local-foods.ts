import type {
  AdultResult,
  GrowthResult,
  IndicatorStatus,
} from "@/lib/growth/growth-calculator";
import type { FoodId } from "@/lib/foods/composition";
import { REF, type Source } from "@/lib/references";

export type { Source };

export type LocalFood = {
  id: string;
  name: string;
  /** Where it comes from locally (sourced). */
  where: string;
  nutrients: string;
  /** Food whose drawing and TKPI values are shown. */
  tkpi: FoodId;
  /** Youngest age it is offered at, in months. */
  fromMonths: number;
  /** How to serve it: 6-23 months, 2-12 years, adults. */
  baby: string;
  child: string;
  adult: string;
  sources: Source[];
};

export type Serving = "baby" | "child" | "adult";

export const localFoods: LocalFood[] = [
  {
    id: "ikan-laut",
    tkpi: "kembung",
    name: "Ikan laut segar",
    where:
      "Perikanan tangkap Pabiringa menghasilkan 2.284 ton pada 2024, dan ikan didaratkan di PPI Tanrusampe. Jenis yang tercatat di perairan Jeneponto antara lain kembung, layang, selar, dan tembang.",
    nutrients: "Protein hewani, lemak baik, zat besi, dan seng.",
    fromMonths: 6,
    baby: "Kukus atau rebus sampai matang, buang semua duri, lumatkan, lalu campur ke bubur atau nasi tim.",
    child:
      "Ikan bakar, pindang, atau kuah kuning sebagai lauk; satu potong sedang tiap kali makan.",
    adult: "Ikan bakar, pindang, atau kuah kuning sebagai lauk utama.",
    sources: [REF.bpsBinamu, REF.ppiTanrusampe, REF.nelwan2001, REF.tkpi2017],
  },
  {
    id: "bandeng-udang",
    tkpi: "bandeng",
    name: "Bandeng dan udang tambak",
    where:
      "Tambak Pabiringa menghasilkan 15,87 ton bandeng dan 1,04 ton udang windu pada 2024.",
    nutrients: "Protein hewani dan zat besi.",
    fromMonths: 6,
    baby: "Kukus sampai matang. Suwir bandeng tipis dan periksa duri halusnya dua kali; cincang halus udang kupas.",
    child:
      "Pallumara bandeng tanpa cabai, atau udang cincang di perkedel jagung.",
    adult: "Pallumara bandeng atau tumis udang dengan sedikit minyak.",
    sources: [REF.bpsBinamu, REF.tkpi2017],
  },
  {
    id: "telur-ayam-kampung",
    tkpi: "telur",
    name: "Telur ayam kampung",
    where: "Warga memelihara ayam kampung: 1.019 ekor di Pabiringa (2024).",
    nutrients:
      "Protein hewani; WHO menganjurkan telur, ikan, atau daging setiap hari untuk anak 6–23 bulan.",
    fromMonths: 6,
    baby: "Rebus sampai kuning dan putihnya matang, lumatkan, lalu campur ke bubur.",
    child: "Telur rebus atau dadar sebagai lauk atau bekal sekolah.",
    adult: "Telur rebus atau dadar dengan sedikit minyak sebagai lauk.",
    sources: [REF.bpsBinamu, REF.whoMpasi, REF.tkpi2017],
  },
  {
    id: "kacang-hijau",
    tkpi: "kacang-hijau",
    name: "Kacang hijau",
    where:
      "Ditanam petani di Kecamatan Binamu (41 ha dipanen pada 2024). Puding kacang hijau sudah dipakai program cegah stunting di Jeneponto.",
    nutrients:
      "Protein nabati. WHO menganjurkan kacang-kacangan sering dimakan, terutama bila ikan, telur, atau daging sedang kurang.",
    fromMonths: 6,
    baby: "Rebus sampai sangat lunak, haluskan, saring kulitnya, lalu campur ke bubur.",
    child: "Bubur kacang hijau dengan sedikit gula sebagai selingan.",
    adult:
      "Bubur kacang hijau dengan sedikit gula, atau tumis tauge sebagai sayur.",
    sources: [REF.bpsBinamu, REF.kelorTamalatea, REF.whoMpasi, REF.tkpi2017],
  },
  {
    id: "daun-kelor",
    tkpi: "kelor",
    name: "Daun kelor",
    where:
      "Mudah ditemukan di Sulawesi Selatan dan sudah dipakai program cegah stunting di Jeneponto, misalnya puding daun kelor di wilayah Puskesmas Tamalatea.",
    nutrients:
      "Kalsiumnya paling tinggi di antara bahan dalam daftar ini, dan zat besinya juga tinggi.",
    fromMonths: 6,
    baby: "Rebus sebentar daun yang muda, haluskan, lalu campur 1–2 sendok teh ke bubur ikan atau bubur jagung.",
    child: "Sayur bening kelor dengan jagung, atau campur ke telur dadar.",
    adult:
      "Sayur bening kelor setiap hari membantu memenuhi anjuran sayur dan buah minimal 400 g sehari.",
    sources: [REF.kelorTamalatea, REF.hastuti2020, REF.whoDiet, REF.tkpi2017],
  },
  {
    id: "buah",
    tkpi: "mangga",
    name: "Buah lokal: pisang, pepaya, mangga",
    where:
      "Dipanen di Kecamatan Binamu pada 2024: mangga 4.778 kuintal, pisang 1.038 kuintal, dan pepaya 94 kuintal.",
    nutrients:
      "Vitamin dan serat. WHO menganjurkan buah dan sayur setiap hari.",
    fromMonths: 6,
    baby: "Lumatkan pisang atau pepaya matang dengan sendok; mangga matang dikerok halus.",
    child:
      "Buah potong sebagai selingan atau bekal sekolah, pengganti jajanan manis.",
    adult: "Buah potong sebagai selingan; bersama sayur, minimal 400 g sehari.",
    sources: [REF.bpsBinamu, REF.whoMpasi, REF.whoDiet, REF.tkpi2017],
  },
  {
    id: "jagung",
    tkpi: "jagung",
    name: "Jagung",
    where:
      "Tanaman pangan dengan produksi tertinggi di Kecamatan Binamu: 29.944 ton pada 2024.",
    nutrients: "Sumber energi dan serat.",
    fromMonths: 6,
    baby: "Rebus jagung pipil, haluskan dan saring kulit arinya, lalu masak bersama ikan atau daun kelor.",
    child:
      "Jagung rebus sebagai selingan pengganti jajanan kemasan, atau campur ke nasi.",
    adult: "Jagung rebus sebagai selingan atau pengganti sebagian nasi.",
    sources: [REF.bpsBinamu, REF.tkpi2017],
  },
  {
    id: "kelapa",
    tkpi: "santan",
    name: "Kelapa (santan, minyak, daging kelapa)",
    where: "Kebun kelapa dalam di Kecamatan Binamu seluas 1.303 ha (2024).",
    nutrients: "Lemak dan energi yang membuat porsi kecil lebih padat gizi.",
    fromMonths: 6,
    baby: "Tambahkan 1 sendok makan santan atau minyak kelapa ke bubur supaya energinya cukup.",
    child:
      "Santan secukupnya untuk kuah sayur atau bubur kacang. Kurangi bila anak berisiko gizi lebih.",
    adult:
      "Pakai secukupnya: minyak kelapa termasuk lemak jenuh, yang sebaiknya diganti lemak tak jenuh seperti dari ikan.",
    sources: [REF.bpsBinamu, REF.whoDiet, REF.tkpi2017],
  },
  {
    id: "rumput-laut",
    tkpi: "rumput-laut",
    name: "Rumput laut",
    where:
      "Produksi Pabiringa 1.111 ton pada 2024; pembudidayanya antara lain di Tanrusampe.",
    nutrients: "Serat dan mineral, termasuk yodium.",
    fromMonths: 12,
    baby: "Mulai usia 1 tahun: cuci bersih, rendam, rebus sampai lunak, lalu cincang sangat halus ke dalam sup.",
    child:
      "Potong kecil untuk sup atau sayur bening, atau buat puding rumput laut dengan sedikit gula.",
    adult: "Sup, sayur bening, atau urap rumput laut untuk tambahan serat.",
    sources: [REF.bpsBinamu, REF.karebalang2024, REF.tkpi2017],
  },
  {
    id: "daging-kuda",
    tkpi: "kuda",
    name: "Daging kuda (coto dan gantala jarang)",
    where:
      "Warga memelihara kuda (58 ekor di Pabiringa pada 2024), dan warung coto kuda ada di hampir setiap sudut Jeneponto, termasuk di Binamu.",
    nutrients: "Daging merah: sumber protein dan zat besi.",
    fromMonths: 12,
    baby: "Mulai usia 1 tahun: cincang halus daging yang sudah empuk ke nasi tim. Jangan beri kuah yang asin dan pedas.",
    child:
      "Ambil daging dari coto atau gantala sebagai lauk; kuah secukupnya tanpa sambal.",
    adult:
      "Pilih bagian tanpa lemak dan batasi kuah yang asin; garam sebaiknya kurang dari 5 g sehari.",
    sources: [REF.bpsBinamu, REF.cotoKuda, REF.whoDiet, REF.tkpi2017],
  },
];

export type AdvicePoint = { text: string; source: Source };
export type FeedingAdvice = {
  title: string;
  points: AdvicePoint[];
  note?: string;
};

const isThin = (s: IndicatorStatus | null | undefined) =>
  !!s && /_(severe_)?thin$/.test(s.code);
const isHeavy = (s: IndicatorStatus | null | undefined) =>
  !!s && /_(risk_over|over|obese)$/.test(s.code);

/** WHO healthy diet fact sheet: fruit and vegetables per day by age. */
function fruitVegGrams(ageMonths: number): number {
  if (ageMonths < 72) return 250;
  return ageMonths < 120 ? 350 : 400;
}

/** Feeding advice by age band plus steps for the child's growth status; every point carries its source. */
export function getFeedingAdvice(result: GrowthResult): FeedingAdvice {
  const { ageMonths, bmiStatus, hfa, under5 } = result;
  const severe = result.primary.severity === 3;
  const thin =
    isThin(bmiStatus) ||
    isThin(under5?.wfh) ||
    (under5?.wfa.severity ?? 0) >= 2;
  const stunted = hfa.severity >= 2;
  const heavy = isHeavy(bmiStatus) || isHeavy(under5?.wfh);
  const clinic = under5 ? "Posyandu atau Puskesmas" : "Puskesmas";

  const points: AdvicePoint[] = [];
  const add = (text: string, source: Source) => points.push({ text, source });

  if (severe)
    add(
      "Segera bawa anak ke Puskesmas untuk pemeriksaan dan penanganan.",
      REF.permenkes2020,
    );

  if (ageMonths < 6) {
    add(
      "Berikan ASI saja sampai usia 6 bulan; MPASI dimulai tepat di usia 6 bulan.",
      REF.whoMpasi,
    );
    if (!severe && result.primary.severity === 2) {
      add(
        "Hasil di atas perlu dicek petugas kesehatan: bawa bayi ke Posyandu atau Puskesmas.",
        REF.permenkes2020,
      );
    }
    return {
      title: "Bayi di bawah 6 bulan: cukup ASI",
      points,
      note: "Bahan lokal di bawah ini untuk ibu menyusui dan untuk persiapan MPASI nanti.",
    };
  }

  if (ageMonths < 24) {
    add(
      ageMonths < 9
        ? "Beri makan 2–3 kali sehari, ditambah 1–2 kali selingan bila perlu."
        : "Beri makan 3–4 kali sehari, ditambah 1–2 kali selingan bila perlu.",
      REF.whoIycf,
    );
    add(
      "Setiap hari beri lauk hewani (ikan, telur, atau daging) serta sayur dan buah.",
      REF.whoMpasi,
    );
    add(
      "Hindari makanan tinggi gula dan garam serta minuman manis.",
      REF.whoMpasi,
    );
    add("Teruskan ASI sampai 2 tahun atau lebih.", REF.whoMpasi);
  } else {
    add(
      "Isi Piringku: setengah piring sayur dan buah, setengah lagi makanan pokok dan lauk pauk.",
      REF.isiPiringku,
    );
    add(
      `Sayur dan buah minimal ${fruitVegGrams(ageMonths)} g sehari untuk usia ini.`,
      REF.whoDiet,
    );
    if (ageMonths > 60) {
      add(
        "Ajak anak aktif bergerak, bermain, atau berolahraga rata-rata 60 menit setiap hari.",
        REF.whoAktivitas,
      );
    }
  }

  if (thin || stunted) {
    add(
      "Biasakan lauk pauk kaya protein, misalnya ikan, telur, tahu, dan tempe.",
      REF.giziSeimbang,
    );
    if (!severe) {
      add(
        `Bawa anak ke ${clinic}: gizi kurang dan pendek perlu ditangani petugas kesehatan.`,
        REF.permenkes2020,
      );
    }
  }
  if (heavy) {
    add(
      "Batasi makanan dan minuman yang manis, asin, dan berlemak, termasuk gorengan.",
      REF.giziSeimbang,
    );
    add(
      "Jangan diet ketat tanpa saran petugas kesehatan; anak masih tumbuh.",
      REF.whoQa,
    );
  }
  if (!severe && !thin && !stunted && !heavy) {
    add(
      "Pertumbuhan baik: teruskan makan beragam setiap hari.",
      REF.giziSeimbang,
    );
  }

  return {
    title:
      ageMonths < 24
        ? "Makan bayi dan anak 6–23 bulan"
        : "Makan anak 2 tahun ke atas",
    points,
  };
}

/** Eating and activity advice for an adult's WHO BMI class; every point carries its source. */
export function getAdultAdvice(result: AdultResult): FeedingAdvice {
  const { code } = result.status;
  const points: AdvicePoint[] = [];
  const add = (text: string, source: Source) => points.push({ text, source });

  if (code === "adult_under") {
    add(
      "IMT di bawah 18,5 menambah risiko masalah kesehatan lain; periksakan diri ke Puskesmas bila berat terus turun atau sering sakit.",
      REF.whoObesityTrs,
    );
    add(
      "Biasakan lauk pauk kaya protein, misalnya ikan, telur, tahu, dan tempe.",
      REF.giziSeimbang,
    );
    add(
      "Isi Piringku: setengah piring sayur dan buah, setengah lagi makanan pokok dan lauk pauk.",
      REF.isiPiringku,
    );
  } else if (code === "adult_normal") {
    add(
      "Pertahankan pola Isi Piringku: setengah piring sayur dan buah, setengah lagi makanan pokok dan lauk pauk.",
      REF.isiPiringku,
    );
    add(
      "Bergerak aktif minimal 150 menit per minggu dengan intensitas sedang.",
      REF.whoAktivitas,
    );
    if (result.bmi >= 23) {
      add(
        "Untuk penduduk Asia, risiko diabetes tipe 2 dan penyakit jantung sudah tinggi pada IMT di bawah 25; jaga agar berat tidak naik.",
        REF.whoAsiaBmi,
      );
    }
  } else {
    if (code !== "adult_preobese") {
      add(
        "Obesitas menaikkan risiko penyakit penyerta seperti diabetes tipe 2, tekanan darah tinggi, dan penyakit jantung; cek tekanan darah dan gula darah di Puskesmas.",
        REF.whoObesityTrs,
      );
    }
    add(
      "Batasi gula di bawah 50 g (sekitar 12 sendok teh) dan garam di bawah 5 g per hari.",
      REF.whoDiet,
    );
    add(
      "Isi setengah piring dengan sayur dan buah, minimal 400 g sehari.",
      REF.whoDiet,
    );
    add(
      "Bergerak aktif 150–300 menit per minggu dengan intensitas sedang.",
      REF.whoAktivitas,
    );
  }

  return { title: "Saran makan dan aktivitas untuk dewasa", points };
}

/** Foods that suit this age; babies under 6 months see the MPASI-ready list. */
export function foodsForAge(ageMonths: number): LocalFood[] {
  const age = Math.max(ageMonths, 6);
  return localFoods.filter((food) => food.fromMonths <= age);
}
