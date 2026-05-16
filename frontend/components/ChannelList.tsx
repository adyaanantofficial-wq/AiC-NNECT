"use client";

import React, { useState } from "react";
import { useServers } from "@/lib/server-context";
import { Hash, Volume2, Plus, Settings, ChevronDown } from "lucide-react";
import { createClient } from "@/lib/supabase-client";

interface ChannelListProps {
  onCreateClick?: () => void;
}

export default function ChannelList({ onCreateClick }: ChannelListProps) {
  const { selectedServer, channels, selectedChannel, setSelectedChannel, loadChannels } =
    useServers();
  const [showMenu, setShowMenu] = useState(false);
  const supabase = createClient();

  const textChannels = channels.filter((c) => c.type === "text");
  const voiceChannels = channels.filter((c) => c.type === "voice");

  const handleRefresh = async () => {
    if (selectedServer) {
      await loadChannels(selectedServer.id);
    }
  };

  if (!selectedServer) {
    return (
      <div className="flex flex-col h-full">
        <div className="px-4 py-3 border-b border-[#1e1f22] h-14 flex items-center justify-between font-semibold text-white">
          <span className="truncate">Select Server</span>
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-400">
          No server selected
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#1e1f22] h-14 flex items-center justify-between font-semibold text-white">
        <span className="truncate">{selectedServer.name}</span>
        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="hover:bg-[#404249] rounded p-1 transition"
          >
            <ChevronDown size={16} />
          </button>
          {showMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-[#2b2d31] rounded shadow-lg z-50">
              <button className="w-full text-left px-4 py-2 hover:bg-[#404249] transition text-sm">
                Server Settings
              </button>
              <button
                onClick={handleRefresh}
                className="w-full text-left px-4 py-2 hover:bg-[#404249] transition text-sm"
              >
                Refresh
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Channels */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {/* Text Channels */}
        {textChannels.length > 0 && (
          <div>
            <div className="text-xs font-bold text-gray-400 px-2 py-2 uppercase flex items-center justify-between">
              <span>Text Channels</span>
              <button
                onClick={onCreateClick}
                className="hover:text-white transition"
              >
                <Plus size={14} />
              </button>
            </div>
            {textChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={`w-full px-2 py-2 rounded flex items-center gap-2 transition text-sm ${
                  selectedChannel?.id === channel.id
                    ? "bg-[#404249] text-white"
                    : "text-gray-300 hover:text-white hover:bg-[#2b2d31]"
                }`}
              >
                <Hash size={16} className="flex-shrink-0" />
                <span className="truncate">{channel.name}</span>
              </button>
            ))}
          </div>
        )}

        {/* Voice Channels */}
        {voiceChannels.length > 0 && (
          <div>
            <div className="text-xs font-bold text-gray-400 px-2 py-2 uppercase">
              Voice Channels
            </div>
            {voiceChannels.map((channel) => (
              <button
                key={channel.id}
                onClick={() => setSelectedChannel(channel)}
                className={`w-full px-2 py-2 rounded flex items-center gap-2 transition text-sm ${
                  selectedChannel?.id === channel.id
                    ? "bg-[#404249] text-white"
                    : "text-gray-300 hover:text-white hover:bg-[#2b2d31]"
                }`}
              >
                <Volume2 size={16} className="flex-shrink-0" />
                <span className="truncate">{channel.name}</span>
              </button>
            ))}
          </div>
        )}

        {channels.length === 0 && (
          <div className="text-center text-gray-400 text-sm py-8">
            <p className="mb-3">No channels yet</p>
            <button
              onClick={onCreateClick}
              className="px-4 py-1 bg-blue-600 hover:bg-blue-700 rounded text-white text-xs"
            >
              Create Channel
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
          )}

          {/* Voice Channels */}
          {voiceChannels.length > 0 && (
            <div>
              <div className="text-xs font-bold text-gray-400 px-2 py-2 uppercase mt-4">
                Voice Channels
              </div>
              {voiceChannels.map((channel) => (
                <button
                  key={channel.id}
                  onClick={() => setCurrentChannel(channel)}
                  className={`w-full px-2 py-2 rounded flex items-center gap-2 transition ${
                    currentChannel?.id === channel.id
                      ? "bg-discord-700 text-white"
                      : "text-gray-400 hover:text-white hover:bg-discord-700/50"
                  }`}
                >
                  <Volume2 size={18} />
                  {channel.name}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* User Panel */}
        <div className="border-t border-discord-700 p-2 bg-discord-900">
          <div className="px-2 py-2 rounded flex items-center justify-between gap-2 hover:bg-discord-700 cursor-pointer transition">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 bg-blue-600 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold">
                {user?.username?.[0].toUpperCase()}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-semibold text-white truncate">
                  {user?.username}
                </div>
                <div className="text-xs text-gray-400 capitalize">
                  {user?.status}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Create Channel Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-discord-800 rounded-lg p-6 w-96">
            <h2 className="text-xl font-bold text-white mb-4">Create Channel</h2>
            <form onSubmit={handleCreateChannel} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Channel Type
                </label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-white">
                    <input
                      type="radio"
                      value="text"
                      checked={channelType === "text"}
                      onChange={(e) => setChannelType(e.target.value as "text" | "voice")}
                      className="accent-blue-500"
                    />
                    <Hash size={16} /> Text
                  </label>
                  <label className="flex items-center gap-2 text-white">
                    <input
                      type="radio"
                      value="voice"
                      checked={channelType === "voice"}
                      onChange={(e) => setChannelType(e.target.value as "text" | "voice")}
                      className="accent-blue-500"
                    />
                    <Volume2 size={16} /> Voice
                  </label>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Channel Name
                </label>
                <input
                  type="text"
                  value={channelName}
                  onChange={(e) => setChannelName(e.target.value)}
                  className="w-full px-3 py-2 bg-discord-900 border border-discord-700 rounded focus:outline-none focus:border-blue-500 text-white"
                  placeholder="general"
                  required
                  maxLength={100}
                />
              </div>
              <div className="flex gap-3 justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setShowCreateModal(false);
                    setChannelName("");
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
