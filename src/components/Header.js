
"use client";

import {
  Menu,
  Search,
  Bell,
  ChevronDown,
} from "lucide-react";

export default function Header({ onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-gray-100 bg-white px-4 sm:px-6 lg:px-8">

      {/* Menu dan Search */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
        >
          <Menu size={23} />
        </button>

        <div className="hidden items-center gap-2 rounded-xl bg-gray-50 px-4 py-2.5 md:flex">
          <Search size={18} className="text-gray-400" />

          <input
            type="text"
            placeholder="Cari sesuatu..."
            className="w-48 bg-transparent text-sm outline-none placeholder:text-gray-400"
          />
        </div>
      </div>

      {/* Profile */}
      <div className="flex items-center gap-3 sm:gap-5">

        <button
          aria-label="Notifikasi"
          className="relative rounded-xl p-2 text-gray-500 hover:bg-gray-100"
        >
          <Bell size={21} />

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>

        <div className="h-9 border-l border-gray-200" />

        <button className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 font-bold text-green-700">
            A
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-sm font-semibold text-gray-800">
              Administrator
            </p>
            <p className="text-xs text-gray-400">
              Super Admin
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-gray-400 sm:block"
          />
        </button>

      </div>
    </header>
  );
}
