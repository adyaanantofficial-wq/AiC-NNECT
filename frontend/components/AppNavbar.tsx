"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Bell, User, Settings } from "lucide-react";
import { useSupabaseAuth } from "@/lib/supabase-auth-store";

export function AppNavbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSupabaseAuth();

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-gradient-to-b from-gray-900 to-gray-800 border-b border-gray-700">
      <div className="flex items-center justify-between h-16 px-4">
        {/* Logo */}
        <Link href="/main" className="font-bold text-lg">
          <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            AIconnect
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/notifications" className="p-2 hover:bg-gray-700 rounded-lg transition">
            <Bell size={20} />
          </Link>
          <Link href="/profile" className="p-2 hover:bg-gray-700 rounded-lg transition">
            <User size={20} />
          </Link>
          <Link href="/settings" className="p-2 hover:bg-gray-700 rounded-lg transition">
            <Settings size={20} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 hover:bg-gray-700 rounded-lg transition"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-gray-700 bg-gray-800">
          <div className="px-4 py-3 space-y-2">
            <Link
              href="/notifications"
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded-lg transition"
            >
              <Bell size={20} />
              <span>Notifications</span>
            </Link>
            <Link
              href="/profile"
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded-lg transition"
            >
              <User size={20} />
              <span>Profile</span>
            </Link>
            <Link
              href="/settings"
              className="flex items-center gap-3 px-4 py-2 hover:bg-gray-700 rounded-lg transition"
            >
              <Settings size={20} />
              <span>Settings</span>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
