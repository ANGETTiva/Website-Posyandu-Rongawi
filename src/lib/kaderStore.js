
const STORAGE_KEY = "posyandu_kader";

const initialKader = [
  {
    id: "KDR001",
    name: "Siti Aminah",
    phone: "081234567801",
    email: "siti@example.com",
    posyandu: "Posyandu Melati",
    region: "RW 01",
    address: "Jl. Melati No. 10",
    status: "Aktif",
  },
  {
    id: "KDR002",
    name: "Dewi Lestari",
    phone: "081234567802",
    email: "dewi@example.com",
    posyandu: "Posyandu Mawar",
    region: "RW 02",
    address: "Jl. Mawar No. 15",
    status: "Aktif",
  },
  {
    id: "KDR003",
    name: "Rina Kartika",
    phone: "081234567803",
    email: "rina@example.com",
    posyandu: "Posyandu Melati",
    region: "RW 01",
    address: "Jl. Kenanga No. 5",
    status: "Nonaktif",
  },
  {
    id: "KDR004",
    name: "Nur Aisyah",
    phone: "081234567804",
    email: "nur@example.com",
    posyandu: "Posyandu Anggrek",
    region: "RW 03",
    address: "Jl. Anggrek No. 20",
    status: "Aktif",
  },
];

export function getKader() {
  if (typeof window === "undefined") return [];

  const saved = localStorage.getItem(STORAGE_KEY);

  if (saved === null) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(initialKader)
    );

    return initialKader;
  }

  try {
    const parsed = JSON.parse(saved);
    return Array.isArray(parsed) ? parsed : initialKader;
  } catch {
    return initialKader;
  }
}

export function saveKader(kader) {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(kader)
  );
}
