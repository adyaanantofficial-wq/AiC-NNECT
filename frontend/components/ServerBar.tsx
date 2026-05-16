"use client";

import React, { useState } from "react";
import { useServers } from "@/lib/server-context";
import { useSupabaseAuth } from "@/lib/supabase-auth-store";
import { Plus, LogOut, Home, Settings } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface ServerBarProps {
  onCreateClick?: () => void;
}

export default function ServerBar({ onCreateClick }: ServerBarProps) {
  const { servers, selectedServer, setSelectedServer } = useServers();
  const { signOut } = useSupabaseAuth();
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);

  const handleLogout = async () => {
    await signOut();
    router.push("/login");
  };

  return (
    <div className="w-20 bg-[#1e1f22] border-r border-[#313338] flex flex-col items-center py-3 gap-2 overflow-y-auto">
      {/* Home */}
      <Link
        href="/main"
        className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-700 flex items-center justify-center text-white font-bold text-lg transition"
        title="Home"
      >
        C
      </Link>

      <div className="w-8 h-1 bg-gray-600 rounded-full my-2" />

      {/* Servers */}
      <div className="flex-1 flex flex-col items-center gap-2 overflow-y-auto">
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => setSelectedServer(server)}
            className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition ${
              selectedServer?.id === server.id
                ? "bg-blue-600 text-white"
                : "bg-[#404249] hover:bg-[#4a4d54] text-gray-200"
            }`}
            title={server.name}
          >
            {server.name.substring(0, 2).toUpperCase()}
          </button>
        ))}
      </div>

      {/* Create Server */}
      <button
        onClick={onCreateClick}
        className="w-12 h-12 rounded-full bg-[#404249] hover:bg-green-600 flex items-center justify-center text-gray-200 hover:text-white transition group"
        title="Create Server"
      >
        <Plus size={24} className="group-hover:rotate-90 transition" />
      </button>

      {/* Menu */}
      <div className="relative mt-2">
        <button
          onClick={() => setShowMenu(!showMenu)}
          className="w-12 h-12 rounded-full bg-[#404249] hover:bg-[#4a4d54] flex items-center justify-center text-gray-200 hover:text-white transition"
          title="Menu"
        >
          <Settings size={24} />
        </button>

        {showMenu && (
          <div className="absolute bottom-16 left-0 w-48 bg-[#313338] rounded-lg shadow-lg py-2 z-50">
            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-2 px-4 py-2 text-red-400 hover:bg-red-600 hover:text-white transition"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
          onClick={() => setCurrentServer(null)}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition font-bold text-sm ${
            !currentServer ? "bg-blue-600" : "bg-discord-700 hover:bg-discord-600"
          }`}
        >
          <Home size={20} />
        </button>

        <div className="w-8 h-0.5 bg-discord-700 my-1"></div>

        {/* Servers */}
        {servers.map((server) => (
          <button
            key={server.id}
            onClick={() => setCurrentServer(server)}
            title={server.name}
            className={`w-12 h-12 rounded-full flex items-center justify-center hover:rounded-2xl transition font-bold text-sm ${
              currentServer?.id === server.id
                ? "rounded-2xl bg-blue-600"
                : "bg-discord-700 hover:bg-discord-600"
            }`}
          >
            {server.icon ? (
              <img
                src={server.icon}
                alt={server.name}
                className="w-full h-full rounded-full object-cover"
              />
            ) : (
              server.name[0].toUpperCase()
            )}
          </button>
        ))}

        {/* Add Server */}
        <button
          onClick={() => setShowCreateModal(true)}
          className="w-12 h-12 border-2 border-discord-700 rounded-full flex items-center justify-center hover:border-green-500 hover:text-green-500 transition"
        >
          <Plus size={20} />
        </button>

        <div className="flex-1"></div>

        {/* Menu */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-12 h-12 bg-discord-700 rounded-full flex items-center justify-center hover:bg-discord-600 transition"
          >
            <Menu size={20} />
          </button>

          {showMenu && (
            <div className="absolute bottom-16 left-0 bg-discord-700 rounded shadow-lg overflow-hidden z-50">
              <button
                onClick={handleLogout}
                className="px-4 py-2 hover:bg-discord-600 flex items-center gap-2 whitespace-nowrap text-white"
              >
                <LogOut size={16} /> Logout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Create Server Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-discord-800 rounded-lg p-6 w-96">
            <h2 className="text-xl font-bold text-white mb-4">Create a Server</h2>
            <form onSubmit={handleCreateServer} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Server Name
                </label>
                <input
                  type="text"
                  value={serverName}
                  onChange={(e) => setServerName(e.target.value)}
                  className="w-full px-3 py-2 bg-discord-900 border border-discord-700 rounded focus:outline-none focus:border-blue-500 text-white"
                  placeholder="My Awesome Server"
                  required
                  maxLength={100}
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setServerName("");
                  }}
                  className="px-4 py-2 bg-discord-700 text-white rounded hover:bg-discord-600 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
