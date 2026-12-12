
"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Search,
  Plus,
  BookOpen,
  Pencil,
  Trash2,
  Eye,
  X,
  ImagePlus,
  FileText,
  Filter,
} from "lucide-react";

import { getArticles, saveArticles } from "@/lib/edukasiStore";

const categories = ["1000 HPK", "ASI", "MPASI", "Gizi"];

const emptyForm = {
  title: "",
  category: "1000 HPK",
  description: "",
  content: "",
  cover: "",
  status: "Draft",
};

export default function ArticleManager() {
  const router = useRouter();

  const [articles, setArticles] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Semua");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    setArticles(getArticles());
  }, []);

  const filteredArticles = useMemo(() => {
    return articles.filter((article) => {
      const matchSearch = article.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        filter === "Semua" || article.category === filter;

      return matchSearch && matchCategory;
    });
  }, [articles, search, filter]);

  const publishedCount = articles.filter(
    (item) => item.status === "Published"
  ).length;

  const draftCount = articles.filter(
    (item) => item.status === "Draft"
  ).length;

  function openAddModal() {
    setEditingId(null);
    setForm(emptyForm);
    setPreview("");
    setModalOpen(true);
  }

  function openEditModal(article) {
    setEditingId(article.id);

    setForm({
      title: article.title,
      category: article.category,
      description: article.description,
      content: article.content,
      cover: article.cover || "",
      status: article.status,
    });

    setPreview(article.cover || "");
    setModalOpen(true);
  }

  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleImage(e) {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("File harus berupa gambar.");
      return;
    }

    if (file.size > 1024 * 1024) {
      alert("Ukuran gambar maksimal 1 MB.");
      e.target.value = "";
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPreview(reader.result);
      setForm((prev) => ({
        ...prev,
        cover: reader.result,
      }));
    };

    reader.readAsDataURL(file);
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!form.title.trim() || !form.content.trim()) {
      alert("Judul dan isi artikel wajib diisi.");
      return;
    }

    let updatedArticles;

    if (editingId) {
      updatedArticles = articles.map((article) =>
        article.id === editingId
          ? {
              ...article,
              ...form,
            }
          : article
      );
    } else {
      const newArticle = {
        id: `ART${Date.now()}`,
        ...form,
        createdAt: new Date().toISOString().slice(0, 10),
      };

      updatedArticles = [newArticle, ...articles];
    }

    setArticles(updatedArticles);
    saveArticles(updatedArticles);

    setModalOpen(false);
    setForm(emptyForm);
    setPreview("");
    setEditingId(null);

    alert(
      editingId
        ? "Artikel berhasil diperbarui!"
        : "Artikel berhasil ditambahkan!"
    );
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      "Apakah kamu yakin ingin menghapus artikel ini?"
    );

    if (!confirmed) return;

    const updatedArticles = articles.filter(
      (article) => article.id !== id
    );

    setArticles(updatedArticles);
    saveArticles(updatedArticles);
  }

  return (
    <div className="space-y-6">

      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-green-600">
            MANAJEMEN KONTEN
          </p>

          <h1 className="mt-2 text-2xl font-bold text-gray-800">
            Edukasi Posyandu
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Kelola artikel edukasi kesehatan ibu dan anak.
          </p>
        </div>

        <button
          onClick={openAddModal}
          className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-green-700"
        >
          <Plus size={18} />
          Tambah Artikel
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Total Artikel</p>
            <BookOpen className="text-green-600" size={23} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-800">
            {articles.length}
          </h2>
          <p className="mt-1 text-xs text-gray-400">Semua artikel</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Published</p>
            <Eye className="text-blue-600" size={23} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-800">
            {publishedCount}
          </h2>
          <p className="mt-1 text-xs text-gray-400">Artikel diterbitkan</p>
        </div>

        <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">Draft</p>
            <FileText className="text-orange-500" size={23} />
          </div>
          <h2 className="mt-3 text-3xl font-bold text-gray-800">
            {draftCount}
          </h2>
          <p className="mt-1 text-xs text-gray-400">Belum diterbitkan</p>
        </div>

      </div>

      {/* Article Table */}
      <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

        <div className="flex flex-col gap-4 border-b border-gray-100 p-5 md:flex-row md:items-center md:justify-between">

          <div>
            <h2 className="font-bold text-gray-800">
              Daftar Artikel
            </h2>
            <p className="mt-1 text-xs text-gray-400">
              Kelola seluruh konten edukasi Posyandu.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5">
              <Search size={17} className="text-gray-400" />
              <input
                type="text"
                placeholder="Cari artikel..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full text-sm outline-none sm:w-44"
              />
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 px-3 py-2.5">
              <Filter size={17} className="text-gray-400" />

              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
                className="bg-transparent text-sm outline-none"
              >
                <option value="Semua">Semua Kategori</option>

                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">

            <thead className="bg-gray-50">
              <tr className="text-xs font-semibold text-gray-500">
                <th className="px-5 py-4">Artikel</th>
                <th className="px-5 py-4">Kategori</th>
                <th className="px-5 py-4">Tanggal</th>
                <th className="px-5 py-4">Status</th>
                <th className="px-5 py-4 text-center">Aksi</th>
              </tr>
            </thead>

            <tbody>
              {filteredArticles.map((article) => (
                <tr
                  key={article.id}
                  className="border-b border-gray-50 hover:bg-gray-50"
                >

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      {article.cover ? (
                        <img
                          src={article.cover}
                          alt={article.title}
                          className="h-12 w-14 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="flex h-12 w-14 items-center justify-center rounded-lg bg-green-50 text-green-600">
                          <BookOpen size={21} />
                        </div>
                      )}

                      <div className="max-w-xs">
                        <p className="text-sm font-semibold text-gray-800">
                          {article.title}
                        </p>
                        <p className="mt-1 truncate text-xs text-gray-400">
                          {article.description || "Tidak ada deskripsi"}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span className="rounded-lg bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
                      {article.category}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm text-gray-500">
                    {article.createdAt}
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                        article.status === "Published"
                          ? "bg-green-50 text-green-700"
                          : "bg-orange-50 text-orange-600"
                      }`}
                    >
                      {article.status}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center justify-center gap-2">

                      <button
                        onClick={() => openEditModal(article)}
                        title="Edit artikel"
                        className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                      >
                        <Pencil size={16} />
                      </button>

                      <button
                        onClick={() => handleDelete(article.id)}
                        title="Hapus artikel"
                        className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                      >
                        <Trash2 size={16} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}

              {filteredArticles.length === 0 && (
                <tr>
                  <td colSpan="5" className="py-12 text-center text-sm text-gray-400">
                    Artikel tidak ditemukan.
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

        <div className="border-t border-gray-100 px-5 py-4 text-xs text-gray-400">
          Menampilkan {filteredArticles.length} dari {articles.length} artikel.
        </div>

      </div>

      {/* Modal Form */}
      {modalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-4">

          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">

            <div className="sticky top-0 flex items-center justify-between border-b border-gray-100 bg-white p-5">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  {editingId ? "Edit Artikel" : "Tambah Artikel"}
                </h2>
                <p className="mt-1 text-xs text-gray-400">
                  Lengkapi informasi konten edukasi.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-5">

              {/* Judul */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Judul Artikel *
                </label>

                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  required
                  placeholder="Masukkan judul artikel"
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100"
                />
              </div>

              {/* Kategori */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Kategori Edukasi *
                </label>

                <select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Deskripsi */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Deskripsi Singkat
                </label>

                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  rows="3"
                  placeholder="Tuliskan ringkasan artikel..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* Cover */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Cover Artikel
                </label>

                <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 p-5 transition hover:border-green-400 hover:bg-green-50">

                  {preview ? (
                    <img
                      src={preview}
                      alt="Preview cover"
                      className="max-h-48 rounded-lg object-contain"
                    />
                  ) : (
                    <>
                      <ImagePlus size={30} className="text-green-600" />
                      <p className="mt-2 text-sm font-medium text-gray-600">
                        Klik untuk upload gambar
                      </p>
                      <p className="mt-1 text-xs text-gray-400">
                        PNG, JPG, JPEG maksimal 1 MB
                      </p>
                    </>
                  )}

                  <input
                    type="file"
                    accept="image/png,image/jpeg,image/webp"
                    onChange={handleImage}
                    className="hidden"
                  />
                </label>

                {preview && (
                  <button
                    type="button"
                    onClick={() => {
                      setPreview("");
                      setForm((prev) => ({
                        ...prev,
                        cover: "",
                      }));
                    }}
                    className="mt-2 text-xs text-red-500"
                  >
                    Hapus gambar
                  </button>
                )}
              </div>

              {/* Konten */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Isi Artikel *
                </label>

                <textarea
                  name="content"
                  value={form.content}
                  onChange={handleChange}
                  required
                  rows="7"
                  placeholder="Tuliskan isi artikel edukasi..."
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                />
              </div>

              {/* Status */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  Status Publikasi
                </label>

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-green-500"
                >
                  <option value="Draft">Draft</option>
                  <option value="Published">Published</option>
                </select>
              </div>

              {/* Buttons */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-gray-100 pt-5 sm:flex-row">

                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                >
                  Batal
                </button>

                <button
                  type="submit"
                  className="rounded-xl bg-green-600 px-5 py-3 text-sm font-semibold text-white hover:bg-green-700"
                >
                  {editingId ? "Simpan Perubahan" : "Simpan Artikel"}
                </button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
