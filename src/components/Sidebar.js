
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  CalendarDays,
  Users,
  Settings,
  HeartPulse,
  X,
  LogOut,
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    href: "/admin",
    icon: LayoutDashboard,
  },
  {
    title: "Manajemen Edukasi",
    href: "/admin/edukasi",
    icon: BookOpen,
  },
  {
    title: "Jadwal Posyandu",
    href: "/admin/jadwal",
    icon: CalendarDays,
  },
  {
    title: "Data Kader",
    href: "/admin/kader",
    icon: Users,
  },
  {
    title: "Pengaturan",
    href: "/admin/pengaturan",
    icon: Settings,
  },
];

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-gray-100 bg-white transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-gray-100 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white">
              <HeartPulse size={25} />
            </div>

            <div>
              <h1 className="text-lg font-bold text-gray-800">
                Posyandu
              </h1>
              <p className="text-xs text-gray-400">
                Admin Management
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="text-gray-500 lg:hidden"
          >
            <X size={22} />
          </button>
        </div>

        {/* Menu */}
        <div className="flex-1 px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu Utama
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const active = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                    active
                      ? "bg-green-600 text-white shadow-md shadow-green-100"
                      : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  <Icon size={19} />
                  {item.title}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Footer Sidebar */}
        <div className="border-t border-gray-100 p-4">
          <div className="rounded-xl bg-green-50 p-4">
            <div className="mb-2 flex items-center gap-2 text-green-700">
              <HeartPulse size={18} />
              <span className="text-sm font-semibold">
                Posyandu Sehat
              </span>
            </div>
            <p className="text-xs leading-relaxed text-gray-500">
              Bersama menjaga kesehatan ibu dan tumbuh kembang anak.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
