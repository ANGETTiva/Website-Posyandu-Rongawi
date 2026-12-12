
"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserX,
  Plus,
  Search,
  Pencil,
  Power,
  X,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";

import { getKader, saveKader } from "@/lib/kaderStore";

const emptyForm = {
  name: "",
  phone: "",
  email: "",
  posyandu: "",
  region: "",
  address: "",
};

export default function KaderManager() {
  const [kader, setKader] = useState([]);
  const [isReady, setIsReady] = useState(false);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("Semua");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  useEffect(() => {
    setKader(getKader());
    setIsReady(true);
  }, []);

  function updateKader(nextKader) {
    setKader(nextKader);
    saveKader(nextKader);
  }

  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowModal(true);
  }

  function openEditModal(item) {
    setEditingId(item.id);

    setForm({
      name: item.name,
      phone: item.phone,
      email: item.email || "",
      posyandu: item.posyandu,
      region: item.region,
      address: item.address || "",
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

    const cleaned = {
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      posyandu: form.posyandu.trim(),
      region: form.region.trim(),
      address: form.address.trim(),
    };

    if (
      !cleaned.name ||
      !cleaned.phone ||
      !cleaned.posyandu ||
      !cleaned.region
    ) {
      setError(
        "Nama, nomor HP, Posyandu, dan wilayah wajib diisi."
      );
      return;
    }

    if (!/^[0-9+\-\s]{8,20}$/.test(cleaned.phone)) {
      setError("Format nomor HP tidak valid.");
      return;
    }

    const duplicatePhone = kader.some(
      (item) =>
        item.phone === cleaned.phone &&
        item.id !== editingId
    );

    if (duplicatePhone) {
      setError("Nomor HP tersebut sudah digunakan.");
      return;
    }

    if (cleaned.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned.email)) {
      setError("Format email tidak valid.");
      return;
    }

    if (editingId) {
      const updated = kader.map((item) =>
        item.id === editingId
          ? { ...item, ...cleaned }
          : item
      );

      updateKader(updated);
    } else {
      const newKader = {
        id: `KDR${Date.now()}`,
        ...cleaned,
        status: "Aktif",
      };

      updateKader([newKader, ...kader]);
    }

    closeModal();
  }

  function toggleStatus(item) {
    const nextStatus =
      item.status === "Aktif" ? "Nonaktif" : "Aktif";

    const confirmed = window.confirm(
      `Apakah Anda yakin ingin mengubah status ${item.name} menjadi ${nextStatus}?`
    );

    if (!confirmed) return;

    const updated = kader.map((person) =>
      person.id === item.id
        ? { ...person, status: nextStatus }
        : person
    );

    updateKader(updated);
  }

  const filteredKader = useMemo(() => {
    const keyword = search.toLowerCase();

    return kader
      .filter((item) => {
        const matchesSearch =
          item.name.toLowerCase().includes(keyword) ||
          item.phone.toLowerCase().includes(keyword) ||
          item.posyandu.toLowerCase().includes(keyword) ||
          item.region.toLowerCase().includes(keyword);

        const matchesStatus =
          statusFilter === "Semua" ||
          item.status === statusFilter;

        return matchesSearch && matchesStatus;
      })
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [kader, search, statusFilter]);

  const total = kader.length;
  const active = kader.filter(
    (item) => item.status === "Aktif"
  ).length;
  const inactive = kader.filter(
    (item) => item.status === "Nonaktif"
  ).length;

  if (!isReady) {
    return (
      <div className="p-8 text-sm text-gray-500">
        Memuat data kader...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Manajemen Data Kader
          </h1>
          <p className="mt-1 text-sm text-gray-500">
            Kelola informasi dan status petugas Posyandu.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-teal-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-teal-700"
        >
          <Plus size={18} />
          Tambah Kader
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <SummaryCard
          title="Total Kader"
          value={total}
          icon={<Users size={22} />}
          color="bg-blue-50 text-blue-600"
        />

        <SummaryCard
          title="Kader Aktif"
          value={active}
          icon={<UserCheck size={22} />}
          color="bg-green-50 text-green-600"
        />

        <SummaryCard
          title="Kader Nonaktif"
          value={inactive}
          icon={<UserX size={22} />}
          color="bg-red-50 text-red-600"
        />
      </div>

      {/* Main table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-100 p-5">
          <h2 className="font-semibold text-gray-800">
            Daftar Kader Posyandu
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Informasi kader yang terdaftar dalam sistem.
          </p>
        </div>

        {/* Search and filter */}
        <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
          <div className="relative">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama, HP, Posyandu, atau wilayah..."
              className="w-full rounded-lg border border-gray-300 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-teal-500"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
          >
            <option value="Semua">Semua Status</option>
            <option value="Aktif">Aktif</option>
            <option value="Nonaktif">Nonaktif</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left text-sm">
            <thead className="bg-gray-50 text-xs uppercase text-gray-500">
              <tr>
                <th className="px-5 py-3">Nama Kader</th>
                <th className="px-5 py-3">Kontak</th>
                <th className="px-5 py-3">Posyandu</th>
                <th className="px-5 py-3">Wilayah</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              {filteredKader.length > 0 ? (
                filteredKader.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-gray-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-gray-800">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        {item.id}
                      </p>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <Phone size={14} />
                        {item.phone}
                      </div>

                      {item.email && (
                        <div className="mt-1 flex items-center gap-2 text-xs text-gray-400">
                          <Mail size={13} />
                          {item.email}
                        </div>
                      )}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      {item.posyandu}
                    </td>

                    <td className="px-5 py-4 text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        {item.region}
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                          item.status === "Aktif"
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => openEditModal(item)}
                          title="Edit kader"
                          className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
                        >
                          <Pencil size={17} />
                        </button>

                        <button
                          onClick={() => toggleStatus(item)}
                          title={
                            item.status === "Aktif"
                              ? "Nonaktifkan kader"
                              : "Aktifkan kader"
                          }
                          className={`rounded-lg p-2 ${
                            item.status === "Aktif"
                              ? "text-red-600 hover:bg-red-50"
                              : "text-green-600 hover:bg-green-50"
                          }`}
                        >
                          <Power size={17} />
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
                    Tidak ada data kader yang sesuai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-500">
          Menampilkan {filteredKader.length} dari {total} kader.
        </div>
      </section>

      {/* Add/Edit modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/40 p-4">
          <div className="my-8 w-full max-w-2xl rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b p-5">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  {editingId ? "Edit Data Kader" : "Tambah Kader Baru"}
                </h2>
                <p className="mt-1 text-xs text-gray-500">
                  Lengkapi informasi kader Posyandu.
                </p>
              </div>

              <button
                onClick={closeModal}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 p-5"
            >
              {error && (
                <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Nama Lengkap *
                </label>
                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Masukkan nama lengkap"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Nomor HP *
                  </label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="08xxxxxxxxxx"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                    required
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="nama@email.com"
                    className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Nama Posyandu *
                </label>
                <input
                  name="posyandu"
                  value={form.posyandu}
                  onChange={handleChange}
                  placeholder="Contoh: Posyandu Melati"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Wilayah *
                </label>
                <input
                  name="region"
                  value={form.region}
                  onChange={handleChange}
                  placeholder="Contoh: RW 01"
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-gray-700">
                  Alamat
                </label>
                <textarea
                  name="address"
                  value={form.address}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Alamat kader..."
                  className="w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500"
                />
              </div>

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
                  {editingId ? "Simpan Perubahan" : "Simpan Kader"}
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
