"use client";

import { Settings, Bell, Shield, Palette, Volume2, Eye, LogOut } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    notifications: true,
    sounds: true,
    showOnlineStatus: true,
    theme: "dark",
  });

  const handleToggle = (key: string) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <main className="min-h-screen bg-black text-white">
      <div className="max-w-2xl mx-auto px-6 py-8">
        <Link href="/main" className="text-gray-400 hover:text-white transition mb-8 flex items-center gap-2">
          ← Back
        </Link>

        <h1 className="text-3xl font-bold mb-8">Settings</h1>

        {/* Notifications */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Bell size={24} className="text-blue-400" />
            <h2 className="text-xl font-semibold">Notifications</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-300">Enable notifications</p>
              <button
                onClick={() => handleToggle('notifications')}
                className={`w-12 h-6 rounded-full transition ${settings.notifications ? 'bg-blue-600' : 'bg-gray-600'}`}
              />
            </div>
            <div className="flex items-center justify-between">
              <p className="text-gray-300">Enable sound</p>
              <button
                onClick={() => handleToggle('sounds')}
                className={`w-12 h-6 rounded-full transition ${settings.sounds ? 'bg-blue-600' : 'bg-gray-600'}`}
              />
            </div>
          </div>
        </div>

        {/* Privacy */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Shield size={24} className="text-purple-400" />
            <h2 className="text-xl font-semibold">Privacy & Safety</h2>
          </div>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <p className="text-gray-300">Show online status</p>
              <button
                onClick={() => handleToggle('showOnlineStatus')}
                className={`w-12 h-6 rounded-full transition ${settings.showOnlineStatus ? 'bg-blue-600' : 'bg-gray-600'}`}
              />
            </div>
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <Palette size={24} className="text-pink-400" />
            <h2 className="text-xl font-semibold">Appearance</h2>
          </div>
          <div>
            <label className="block text-sm font-semibold mb-2">Theme</label>
            <select className="w-full px-4 py-2 bg-gray-700/50 border border-gray-600 rounded-lg">
              <option value="dark">Dark</option>
              <option value="light">Light</option>
            </select>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-red-700/30 p-6">
          <h2 className="text-xl font-semibold text-red-400 mb-4">Danger Zone</h2>
          <button className="px-6 py-2 bg-red-600/20 hover:bg-red-600/30 border border-red-600/50 text-red-400 rounded-lg font-semibold transition flex items-center gap-2">
            <LogOut size={18} />
            Sign Out
          </button>
        </div>
      </div>
    </main>
  );
}
