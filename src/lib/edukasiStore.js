
const STORAGE_KEY = "posyandu_edukasi";

const initialArticles = [
  {
    id: "ART001",
    title: "Mengenal 1000 Hari Pertama Kehidupan",
    category: "1000 HPK",
    description: "Pentingnya menjaga kesehatan dan gizi sejak masa kehamilan hingga anak berusia dua tahun.",
    content: "1000 Hari Pertama Kehidupan merupakan periode penting dalam pertumbuhan dan perkembangan anak.",
    cover: "",
    status: "Published",
    createdAt: "2026-12-01",
  },
  {
    id: "ART002",
    title: "Manfaat ASI Eksklusif untuk Bayi",
    category: "ASI",
    description: "Mengenal manfaat pemberian ASI eksklusif bagi kesehatan dan tumbuh kembang bayi.",
    content: "ASI eksklusif merupakan pemberian ASI kepada bayi sejak lahir hingga usia enam bulan.",
    cover: "",
    status: "Published",
    createdAt: "2026-12-03",
  },
  {
    id: "ART003",
    title: "Panduan MPASI untuk Bayi Usia 6 Bulan",
    category: "MPASI",
    description: "Panduan awal memperkenalkan makanan pendamping ASI kepada bayi.",
    content: "MPASI mulai diperkenalkan ketika bayi berusia sekitar enam bulan.",
    cover: "",
    status: "Draft",
    createdAt: "2026-12-05",
  },
  {
    id: "ART004",
    title: "Pentingnya Gizi Seimbang bagi Balita",
    category: "Gizi",
    description: "Mengenal kebutuhan gizi seimbang untuk mendukung pertumbuhan balita.",
    content: "Gizi seimbang membantu mendukung pertumbuhan dan perkembangan anak.",
    cover: "",
    status: "Published",
    createdAt: "2026-12-07",
  },
];

export function getArticles() {
  if (typeof window === "undefined") return [];

  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialArticles)
    );

    return initialArticles;
  }

  try {
    return JSON.parse(stored);
  } catch {
    return initialArticles;
  }
}

export function saveArticles(articles) {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(articles)
    );
  }
}
