
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CalendarDays,
  Clock3,
  MapPin,
  Plus,
  Search,
  Pencil,
  Trash2,
  X,
  ClipboardList,
  CheckCircle2,
  CalendarCheck,
} from "lucide-react";

import {
  getSchedules,
  saveSchedules,
} from "@/lib/jadwalStore";

const emptyForm = {
  name: "",
  type: "Penimbangan",
  date: "",
  time: "",
  location: "",
  description: "",
  status: "Terjadwal",
};

const typeStyles = {
  Penimbangan: "bg-blue-100 text-blue-700",
  Imunisasi: "bg-purple-100 text-purple-700",
  Penyuluhan: "bg-amber-100 text-amber-700",
};

const statusStyles = {
  Terjadwal: "bg-blue-100 text-blue-700",
  Selesai: "bg-green-100 text-green-700",
  Dibatalkan: "bg-red-100 text-red-700",
};

function formatDate(date) {
  if (!date) return "-";

  return new Date(`${date}T00:00:00`).toLocaleDateString(
    "id-ID",
    {
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );
}

export default function ScheduleManager() {
  const [schedules, setSchedules] = useState([]);
  const [isReady, setIsReady] = useState(false);
  const [today, setToday] = useState("");

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("Semua");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

useEffect(() => {
  const now = new Date();

  const localToday = [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0"),
  ].join("-");

  setToday(localToday);
  setSchedules(getSchedules());
  setIsReady(true);
}, []);

  function updateSchedules(nextSchedules) {
    setSchedules(nextSchedules);
    saveSchedules(nextSchedules);
  }

  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowModal(true);
  }

  function openEditModal(schedule) {
    setEditingId(schedule.id);
    setForm({
      name: schedule.name,
      type: schedule.type,
      date: schedule.date,
      time: schedule.time,
      location: schedule.location,
      description: schedule.description || "",
      status: schedule.status,
    });
    setError("");
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setEditingId(null);
    setForm(emptyForm);
    setError("");
  }

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (
      !form.name.trim() ||
      !form.date ||
      !form.time ||
      !form.location.trim()
    ) {
      setError("Mohon lengkapi nama, tanggal, waktu, dan lokasi.");
      return;
    }

    if (today && form.date < today) {
    setError("Tanggal kegiatan tidak boleh sebelum hari ini.");
    return;
    }

    if (editingId) {
      const updated = schedules.map((item) =>
        item.id === editingId
          ? { ...item, ...form }
          : item
      );

      updateSchedules(updated);
    } else {
      const newSchedule = {
        id: `JDL${Date.now()}`,
        ...form,
      };

      updateSchedules([newSchedule, ...schedules]);
    }

    closeModal();
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Apakah Anda yakin ingin menghapus jadwal ini?"
    );

    if (!confirmed) return;

    updateSchedules(
      schedules.filter((item) => item.id !== id)
    );
  }

  const filteredSchedules = useMemo(() => {
    return schedules
      .filter((item) => {
        const keyword = search.toLowerCase();

        const matchesSearch =
          item.name.toLowerCase().includes(keyword) ||
          item.location.toLowerCase().includes(keyword);

        const matchesType =
          typeFilter === "Semua" || item.type === typeFilter;

        const matchesStatus =
          statusFilter === "Semua" ||
          item.status === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        return (
          new Date(`${a.date}T${a.time}`) -
          new Date(`${b.date}T${b.time}`)
        );
      });
  }, [schedules, search, typeFilter, statusFilter]);

  const total = schedules.length;
  const upcoming = schedules.filter(
    (item) => item.date >= today && item.status === "Terjadwal"
  ).length;
  const completed = schedules.filter(
    (item) => item.status === "Selesai"
  ).length;
  const cancelled = schedules.filter(
    (item) => item.status === "Dibatalkan"
  ).length;

  if (!isReady) {
    return (
      <div className="p-8 text-sm text-gray-500">
        Memuat data jadwal...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Manajemen Jadwal Posyandu
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Kelola jadwal kegiatan dan pelayanan Posyandu.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
        >
          <Plus size={18} />
          Tambah Jadwal
        </button>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Total Jadwal"
          value={total}
          icon={<CalendarDays size={22} />}
          color="bg-blue-50 text-blue-600"
        />

        <SummaryCard
          title="Jadwal Mendatang"
          value={upcoming}
          icon={<Clock3 size={22} />}
          color="bg-amber-50 text-amber-600"
        />

        <SummaryCard
          title="Selesai"
          value={completed}
          icon={<CheckCircle2 size={22} />}
          color="bg-green-50 text-green-600"
        />

        <SummaryCard
          title="Dibatalkan"
          value={cancelled}
          icon={<ClipboardList size={22} />}
          color="bg-red-50 text-red-600"
        />
      </div>

      {/* Schedule list */}
      <section className="rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-800">
            Daftar Jadwal Kegiatan
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Daftar seluruh kegiatan Posyandu yang telah dicatat.
          </p>
        </div>

        {/* Search and filters */}
        <div className="grid grid-cols-1 gap-3 p-5 md:grid-cols-3">
          <div className="relative md:col-span-1">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari kegiatan atau lokasi..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500"
            />
          </div>

          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          >
            <option value="Semua">Semua Jenis</option>
            <option value="Penimbangan">Penimbangan</option>
            <option value="Imunisasi">Imunisasi</option>
            <option value="Penyuluhan">Penyuluhan</option>
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          >
            <option value="Semua">Semua Status</option>
            <option value="Terjadwal">Terjadwal</option>
            <option value="Selesai">Selesai</option>
            <option value="Dibatalkan">Dibatalkan</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3">Kegiatan</th>
                <th className="px-5 py-3">Jenis</th>
                <th className="px-5 py-3">Tanggal & Waktu</th>
                <th className="px-5 py-3">Lokasi</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredSchedules.length > 0 ? (
                filteredSchedules.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {item.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${typeStyles[item.type]}`}
                      >
                        {item.type}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      <div>{formatDate(item.date)}</div>
                      <div className="mt-1 text-xs text-gray-400">
                        {item.time} WIB
                      </div>
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={15} />
                        {item.location}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${statusStyles[item.status]}`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEditModal(item)}
                          title="Edit jadwal"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => handleDelete(item.id)}
                          title="Hapus jadwal"
                          className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 size={17} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="px-5 py-12 text-center text-gray-400"
                  >
                    Tidak ada jadwal yang sesuai dengan pencarian.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
          Menampilkan {filteredSchedules.length} dari {total} jadwal.
        </div>
      </section>

      {/* Add/Edit modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {editingId ? "Edit Jadwal" : "Tambah Jadwal Baru"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Masukkan informasi kegiatan Posyandu.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 p-5">
              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Nama Kegiatan *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Contoh: Penimbangan Balita Bulanan"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Jenis Kegiatan *
                </label>
                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                >
                  <option value="Penimbangan">Penimbangan</option>
                  <option value="Imunisasi">Imunisasi</option>
                  <option value="Penyuluhan">Penyuluhan</option>
                </select>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Tanggal *
                  </label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={today}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Waktu *
                  </label>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Lokasi *
                </label>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Contoh: Posyandu Melati / Balai RW 01"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Keterangan
                </label>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Keterangan tambahan kegiatan..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                />
              </div>

              {editingId && (
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Status Kegiatan
                  </label>
                  <select
                    name="status"
                    value={form.status}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  >
                    <option value="Terjadwal">Terjadwal</option>
                    <option value="Selesai">Selesai</option>
                    <option value="Dibatalkan">Dibatalkan</option>
                  </select>
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t pt-4 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={closeModal}
                  className="rounded-lg border border-gray-300 px-4 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-teal-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
                >
                  {editingId ? "Simpan Perubahan" : "Simpan Jadwal"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function SummaryCard({ title, value, icon, color }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <p className="mt-2 text-2xl font-bold text-gray-800">
            {value}
          </p>
        </div>

        <div className={`rounded-xl p-3 ${color}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}
