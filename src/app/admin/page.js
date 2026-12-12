
import {
  BookOpen,
  CalendarDays,
  Users,
  Activity,
  ArrowUpRight,
  Clock,
  MapPin,
  Plus,
  ArrowRight,
} from "lucide-react";

import StatCard from "@/components/StatCard";

const activities = [
  {
    title: "Artikel edukasi baru ditambahkan",
    description: "Panduan MPASI untuk bayi usia 6 bulan",
    time: "10 menit yang lalu",
    icon: BookOpen,
    color: "text-green-600 bg-green-50",
  },
  {
    title: "Jadwal Posyandu diperbarui",
    description: "Kegiatan Posyandu Melati",
    time: "30 menit yang lalu",
    icon: CalendarDays,
    color: "text-blue-600 bg-blue-50",
  },
  {
    title: "Data kader baru ditambahkan",
    description: "Kader Posyandu wilayah RW 04",
    time: "1 jam yang lalu",
    icon: Users,
    color: "text-orange-600 bg-orange-50",
  },
];

const schedules = [
  {
    name: "Posyandu Melati",
    location: "Balai RW 01",
    date: "12 Desember 2026",
    type: "Penimbangan Balita",
    status: "Akan Datang",
  },
  {
    name: "Posyandu Mawar",
    location: "Balai RW 02",
    date: "14 Desember 2026",
    type: "Imunisasi",
    status: "Akan Datang",
  },
  {
    name: "Posyandu Anggrek",
    location: "Balai RW 03",
    date: "16 Desember 2026",
    type: "Penyuluhan Gizi",
    status: "Akan Datang",
  },
];

export default function DashboardAdmin() {
  return (
    <div className="space-y-8">

      {/* Welcome Section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-green-600">
            ADMINISTRATOR PANEL
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-800 sm:text-3xl">
            Dashboard Admin
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Selamat datang! Kelola informasi dan kegiatan Posyandu
            melalui halaman administrasi.
          </p>
        </div>

        <div className="rounded-xl border border-gray-100 bg-white px-4 py-3 shadow-sm">
          <p className="text-xs text-gray-400">
            Hari ini
          </p>

          <p className="mt-1 text-sm font-semibold text-gray-700">
            10 Desember 2026
          </p>
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-4">
          <h2 className="text-lg font-bold text-gray-800">
            Ringkasan Data
          </h2>

          <p className="text-sm text-gray-500">
            Informasi umum pengelolaan Posyandu.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Artikel Edukasi"
            value="24"
            description="Total artikel yang tersedia"
            icon={BookOpen}
            color="text-green-600"
            bgColor="bg-green-50"
          />

          <StatCard
            title="Jadwal Posyandu"
            value="12"
            description="Total jadwal kegiatan"
            icon={CalendarDays}
            color="text-blue-600"
            bgColor="bg-blue-50"
          />

          <StatCard
            title="Total Kader"
            value="18"
            description="Kader terdaftar"
            icon={Users}
            color="text-orange-600"
            bgColor="bg-orange-50"
          />

          <StatCard
            title="Aktivitas Admin"
            value="08"
            description="Aktivitas hari ini"
            icon={Activity}
            color="text-purple-600"
            bgColor="bg-purple-50"
          />

        </div>
      </section>

      {/* Content Area */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Activity */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="font-bold text-gray-800">
                Aktivitas Terbaru
              </h2>

              <p className="mt-1 text-xs text-gray-400">
                Riwayat aktivitas pengelolaan admin
              </p>
            </div>

            <button className="text-sm font-medium text-green-600">
              Lihat Semua
            </button>
          </div>

          <div className="space-y-5">
            {activities.map((activity, index) => {
              const Icon = activity.icon;

              return (
                <div
                  key={index}
                  className="flex items-start gap-4"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${activity.color}`}
                  >
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-semibold text-gray-800">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {activity.description}
                    </p>

                    <p className="mt-2 flex items-center gap-1 text-xs text-gray-400">
                      <Clock size={13} />
                      {activity.time}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={17}
                    className="text-gray-300"
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Quick Menu */}
        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

          <h2 className="font-bold text-gray-800">
            Menu Cepat
          </h2>

          <p className="mt-1 text-xs text-gray-400">
            Akses fitur administrasi
          </p>

          <div className="mt-5 space-y-3">

            <a
              href="/admin/edukasi/tambah"
              className="flex items-center justify-between rounded-xl bg-green-50 p-4 transition hover:bg-green-100"
            >
              <div className="flex items-center gap-3">
                <BookOpen className="text-green-600" size={20} />

                <span className="text-sm font-medium text-gray-700">
                  Tambah Artikel
                </span>
              </div>

              <Plus size={18} className="text-green-600" />
            </a>

            <a
              href="/admin/jadwal/tambah"
              className="flex items-center justify-between rounded-xl bg-blue-50 p-4 transition hover:bg-blue-100"
            >
              <div className="flex items-center gap-3">
                <CalendarDays className="text-blue-600" size={20} />

                <span className="text-sm font-medium text-gray-700">
                  Tambah Jadwal
                </span>
              </div>

              <Plus size={18} className="text-blue-600" />
            </a>

            <a
              href="/admin/kader/tambah"
              className="flex items-center justify-between rounded-xl bg-orange-50 p-4 transition hover:bg-orange-100"
            >
              <div className="flex items-center gap-3">
                <Users className="text-orange-600" size={20} />

                <span className="text-sm font-medium text-gray-700">
                  Tambah Kader
                </span>
              </div>

              <Plus size={18} className="text-orange-600" />
            </a>

          </div>
        </div>
      </section>

      {/* Schedule Table */}
      <section className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

        <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-bold text-gray-800">
              Jadwal Posyandu Terdekat
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Daftar kegiatan Posyandu yang akan dilaksanakan
            </p>
          </div>

          <a
            href="/admin/jadwal"
            className="flex items-center gap-2 text-sm font-medium text-green-600 hover:text-green-700"
          >
            Lihat Semua
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">

            <thead>
              <tr className="border-b border-gray-100 text-xs text-gray-400">
                <th className="px-3 py-4 font-medium">Nama Posyandu</th>
                <th className="px-3 py-4 font-medium">Lokasi</th>
                <th className="px-3 py-4 font-medium">Tanggal</th>
                <th className="px-3 py-4 font-medium">Jenis Kegiatan</th>
                <th className="px-3 py-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {schedules.map((schedule, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50"
                >
                  <td className="px-3 py-4 text-sm font-semibold text-gray-700">
                    {schedule.name}
                  </td>

                  <td className="px-3 py-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {schedule.location}
                    </span>
                  </td>

                  <td className="px-3 py-4 text-sm text-gray-500">
                    {schedule.date}
                  </td>

                  <td className="px-3 py-4 text-sm text-gray-500">
                    {schedule.type}
                  </td>

                  <td className="px-3 py-4">
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-medium text-green-700">
                      {schedule.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 pt-5 text-center text-xs text-gray-400">
        © 2026 Posyandu Admin Management. All Rights Reserved.
      </footer>

    </div>
  );
}
