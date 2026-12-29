/** A link shown next to a claim. */
export type Source = { label: string; url: string };

/** A source plus its APA 7 entry for the Daftar Pustaka page; *asterisks* mark italics. */
export type Reference = Source & { citation: string };

// For undated web pages (APA: retrieval date + URL).
const ACCESSED = "Diakses 28 Desember 2026, dari";

export const REF = {
  bpsBinamu: {
    label: "BPS Jeneponto (2025): Kecamatan Binamu Dalam Angka",
    citation:
      "Badan Pusat Statistik Kabupaten Jeneponto. (2025). *Kecamatan Binamu dalam angka 2025* (Vol. 15; Katalog 1102001.7304030). BPS Kabupaten Jeneponto.",
    url: "https://jenepontokab.bps.go.id/id/publication/2025/09/26/98218402ed0565c2da5ecdd8/kecamatan-binamu-dalam-angka-2025.html",
  },
  riskesdas: {
    label: "Riskesdas 2018 (Kemenkes)",
    citation:
      "Badan Penelitian dan Pengembangan Kesehatan. (2019). *Laporan nasional Riskesdas 2018*. Kementerian Kesehatan Republik Indonesia.",
    url: "https://repository.badankebijakan.kemkes.go.id/id/eprint/3514/",
  },
  deOnis2007: {
    label: "de Onis dkk. (2007): WHO Reference 2007",
    citation:
      "de Onis, M., Onyango, A. W., Borghi, E., Siyam, A., Nishida, C., & Siekmann, J. (2007). Development of a WHO growth reference for school-aged children and adolescents. *Bulletin of the World Health Organization, 85*(9), 660–667.",
    url: "https://doi.org/10.2471/BLT.07.043497",
  },
  hastuti2020: {
    label: "Hastuti, Unhas (2020): daun kelor di Jeneponto",
    citation:
      "Hastuti. (2020). *Efek pemberian daun kelor (Moringa oleifera) pada ibu hamil dan menyusui terhadap kejadian stunting dan perkembangan anak usia 18–23 bulan di Kabupaten Jeneponto* [Disertasi, Universitas Hasanuddin]. Repository Universitas Hasanuddin.",
    url: "https://repository.unhas.ac.id/id/eprint/983/",
  },
  permenkes2020: {
    label: "Permenkes No. 2 Tahun 2020",
    citation:
      "Kementerian Kesehatan Republik Indonesia. (2020). *Peraturan Menteri Kesehatan Republik Indonesia Nomor 2 Tahun 2020 tentang Standar Antropometri Anak*.",
    url: "https://jdih.kemkes.go.id/storage/documents/pdfs/2020permenkes002.pdf",
  },
  akg2019: {
    label: "Permenkes No. 28 Tahun 2019: Angka Kecukupan Gizi",
    citation:
      "Kementerian Kesehatan Republik Indonesia. (2019). *Peraturan Menteri Kesehatan Republik Indonesia Nomor 28 Tahun 2019 tentang Angka Kecukupan Gizi yang Dianjurkan untuk Masyarakat Indonesia*.",
    url: "https://jdih.kemkes.go.id/storage/documents/pdfs/2019permenkes028.pdf",
  },
  giziSeimbang: {
    label: "Permenkes No. 41 Tahun 2014: Pedoman Gizi Seimbang",
    citation:
      "Kementerian Kesehatan Republik Indonesia. (2014). *Peraturan Menteri Kesehatan Republik Indonesia Nomor 41 Tahun 2014 tentang Pedoman Gizi Seimbang*.",
    url: "https://jdih.kemkes.go.id/storage/documents/pdfs/2014permenkes041.pdf",
  },
  isiPiringku: {
    label: "Kemenkes: Isi Piringku",
    citation: `Kementerian Kesehatan Republik Indonesia. (t.t.). *Isi Piringku: Pedoman makan kekinian orang Indonesia*. Ayo Sehat. ${ACCESSED}`,
    url: "https://ayosehat.kemkes.go.id/isi-piringku-pedoman-makan-kekinian-orang-indonesia",
  },
  cotoKuda: {
    label: "Kumparan: kuliner daging kuda Jeneponto",
    citation: `makassarlapar. (t.t.). *Menyantap kuliner khas Jeneponto, Sulsel, yang dibuat dari daging kuda* [Konten pengguna]. Kumparan. ${ACCESSED}`,
    url: "https://kumparan.com/makassarlapar/menyantap-kuliner-khas-jeneponto-sulsel-yang-dibuat-dari-daging-kuda-1sBvdu4tyFS",
  },
  kelorTamalatea: {
    label: "Nurfitri dkk. (2023): kreasi pangan lokal Tamalatea",
    citation:
      "Nurfitri, Hatta, M., Renaldi M., & Jufri. (2023). Peningkatan minat anak mengkonsumsi makanan tinggi protein melalui program “Kreasi Pangan Lokal” dalam upaya pencegahan stunting. *Jurnal Pengabdian Masyarakat Gerakan Aksi Sehat (GESIT), 3*(2), 124–130.",
    url: "https://doi.org/10.51171/jgs.v3i2.389",
  },
  ppiTanrusampe: {
    label: "Widyasari, Unhas (2022): PPI Tanrusampe",
    citation:
      "Widyasari, F. (2022). *Kondisi fasilitas dan tingkat pemanfaatan serta permasalahan Pangkalan Pendaratan Ikan (PPI) Tanrusampe Kabupaten Jeneponto, Sulawesi Selatan* [Skripsi, Universitas Hasanuddin]. Repository Universitas Hasanuddin.",
    url: "http://repository.unhas.ac.id/id/eprint/25752/",
  },
  tkpi2017: {
    label: "Kemenkes (2018): Tabel Komposisi Pangan Indonesia 2017",
    citation:
      "Kementerian Kesehatan Republik Indonesia. (2018). *Tabel komposisi pangan Indonesia 2017*. Kementerian Kesehatan RI.",
    url: "https://repo.upertis.ac.id/1110/",
  },
  juknisPmt2025: {
    label: "Kemenkes (2025): Juknis PMT pangan lokal",
    citation:
      "Kementerian Kesehatan Republik Indonesia. (2025). *Petunjuk teknis pemberian makanan tambahan berbahan pangan lokal bagi ibu hamil dan balita bermasalah gizi* (Edisi revisi ke-3). Kementerian Kesehatan RI.",
    url: "https://aipvogi.org/wp-content/uploads/2025/03/V13_20_03_2025_KDT_ISBN_Edit_Juknis_PMT_Lokal_2025_Lampiran_Kepdirjen.pdf",
  },
  nelwan2001: {
    label: "Nelwan, IPB (2001): jenis ikan perairan Jeneponto",
    citation:
      "Nelwan, A. F. P. (2001). *Studi tentang variabilitas hasil tangkapan mini purse seine di perairan Kabupaten Jeneponto, Sulawesi Selatan dan hubungannya dengan faktor lingkungan*. IPB Repository.",
    url: "https://repository.ipb.ac.id/handle/123456789/3950",
  },
  karebalang2024: {
    label: "Karebalang, Unhas (2024): rumput laut Tanrusampe",
    citation:
      "Karebalang, F. (2024). *Faktor-faktor yang mempengaruhi pendapatan pembudidaya rumput laut di Tanrusampe, Kelurahan Pabiringa, Kecamatan Binamu, Kabupaten Jeneponto* [Skripsi, Universitas Hasanuddin]. Repository Universitas Hasanuddin.",
    url: "https://repository.unhas.ac.id/id/eprint/36332/",
  },
  barobbo: {
    label: "RRI Makassar: barobbo",
    citation: `RRI Makassar. (t.t.). *Barobbo, sajian sederhana yang kaya rasa dan tradisi*. ${ACCESSED}`,
    url: "https://rri.co.id/makassar/kuliner/1479786/barobbo-sajian-sederhana-yang-kaya-rasa-dan-tradisi",
  },
  whoAsiaBmi: {
    label: "WHO Expert Consultation (2004): IMT penduduk Asia",
    citation:
      "WHO Expert Consultation. (2004). Appropriate body-mass index for Asian populations and its implications for policy and intervention strategies. *The Lancet, 363*(9403), 157–163.",
    url: "https://doi.org/10.1016/S0140-6736(03)15268-3",
  },
  whoObesityTrs: {
    label: "WHO (2000): klasifikasi IMT dewasa",
    citation:
      "World Health Organization. (2000). *Obesity: Preventing and managing the global epidemic: Report of a WHO consultation* (WHO Technical Report Series No. 894). World Health Organization.",
    url: "https://iris.who.int/handle/10665/42330",
  },
  whoGrowthStandards: {
    label: "WHO (2006): Child Growth Standards",
    citation:
      "World Health Organization. (2006). *WHO child growth standards: Length/height-for-age, weight-for-age, weight-for-length, weight-for-height and body mass index-for-age: Methods and development*. World Health Organization.",
    url: "https://www.who.int/publications/i/item/924154693X",
  },
  whoFlags: {
    label: "WHO (2019): sistem flag z-score",
    citation:
      "World Health Organization. (2019). *WHO Anthro Survey Analyser: Quick guide*. World Health Organization.",
    url: "https://cdn.who.int/media/docs/default-source/child-growth/child-growth-standards/software/anthro-survey-analyser-quickguide.pdf",
  },
  whoAktivitas: {
    label: "WHO (2020): pedoman aktivitas fisik",
    citation:
      "World Health Organization. (2020). *WHO guidelines on physical activity and sedentary behaviour*. World Health Organization.",
    url: "https://www.who.int/publications/i/item/9789240015128",
  },
  whoMpasi: {
    label: "WHO (2023): pedoman MPASI 6–23 bulan",
    citation:
      "World Health Organization. (2023). *WHO guideline for complementary feeding of infants and young children 6–23 months of age*. World Health Organization.",
    url: "https://www.ncbi.nlm.nih.gov/books/NBK596430/",
  },
  whoQa: {
    label: "WHO (2025): tanya jawab standar pertumbuhan",
    citation:
      "World Health Organization. (2025, 12 Februari). *Child growth standards* [Tanya jawab].",
    url: "https://www.who.int/news-room/questions-and-answers/item/child-growth-standards",
  },
  whoDiet: {
    label: "WHO (2026): pola makan sehat",
    citation:
      "World Health Organization. (2026a, 26 Januari). *Healthy diet* [Lembar fakta].",
    url: "https://www.who.int/news-room/fact-sheets/detail/healthy-diet",
  },
  whoIycf: {
    label: "WHO (2026): makan bayi dan anak",
    citation:
      "World Health Organization. (2026b, 4 Agustus). *Infant and young child feeding* [Lembar fakta].",
    url: "https://www.who.int/news-room/fact-sheets/detail/infant-and-young-child-feeding",
  },
  whoMalnutrition: {
    label: "WHO (2024): malnutrisi",
    citation:
      "World Health Organization. (2024, 1 Maret). *Malnutrition* [Lembar fakta].",
    url: "https://www.who.int/news-room/fact-sheets/detail/malnutrition",
  },
  whoObesity: {
    label: "WHO (2026): obesitas dan berat badan lebih",
    citation:
      "World Health Organization. (2026c, 7 Oktober). *Obesity and overweight* [Lembar fakta].",
    url: "https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight",
  },
  whoBmiSchoolAge: {
    label: "WHO: IMT/U 5–19 tahun",
    citation: `World Health Organization. (t.t.). *BMI-for-age (5–19 years)*. ${ACCESSED}`,
    url: "https://www.who.int/tools/growth-reference-data-for-5to19-years/indicators/bmi-for-age",
  },
} satisfies Record<string, Reference>;

/** Daftar Pustaka order: alphabetical by author, as APA lists it. */
export const bibliography: Reference[] = Object.values(REF).sort((a, b) =>
  a.citation.localeCompare(b.citation, "id"),
);
