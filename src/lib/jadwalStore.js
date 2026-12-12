
const STORAGE_KEY = "posyandu_jadwal";

const initialSchedules = [
  {
    id: "JDL001",
    name: "Penimbangan Balita Bulanan",
    type: "Penimbangan",
    date: "2026-12-15",
    time: "08:00",
    location: "Balai RW 01",
    description: "Penimbangan berat dan pengukuran tinggi badan balita.",
    status: "Terjadwal",
  },
  {
    id: "JDL002",
    name: "Imunisasi Balita",
    type: "Imunisasi",
    date: "2026-12-18",
    time: "09:00",
    location: "Posyandu Melati",
    description: "Pelayanan imunisasi untuk balita sesuai jadwal.",
    status: "Terjadwal",
  },
  {
    id: "JDL003",
    name: "Penyuluhan Gizi 1000 HPK",
    type: "Penyuluhan",
    date: "2026-12-22",
    time: "10:00",
    location: "Aula Kelurahan",
    description: "Edukasi gizi ibu hamil, menyusui, dan MPASI.",
    status: "Terjadwal",
  },
];

export function getSchedules() {
  if (typeof window === "undefined") return [];

  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === null) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialSchedules)
    );

    return initialSchedules;
  }

  try {
    return JSON.parse(saved);
  } catch {
    return initialSchedules;
  }
}

export function saveSchedules(schedules) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(schedules)
  );
}
