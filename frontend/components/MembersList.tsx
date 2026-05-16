"use client";

import React, { useState, useEffect } from "react";
import { useServers } from "@/lib/server-context";
import { createClient } from "@/lib/supabase-client";
import { Users } from "lucide-react";

interface Member {
  id: string;
  username: string;
  status: "online" | "idle" | "dnd" | "offline";
  avatar?: string;
}

export default function MembersList() {
  const { selectedServer } = useServers();
  const supabase = createClient();
  const [members, setMembers] = useState<Member[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedServer) {
      fetchMembers();
    }
  }, [selectedServer]);

  const fetchMembers = async () => {
    if (!selectedServer) return;

    setIsLoading(true);
    try {
      // Fetch member profiles for this server
      const { data: memberIds, error: error1 } = await supabase
        .from("server_members")
        .select("user_id")
        .eq("server_id", selectedServer.id);

      if (error1) throw error1;

      if (memberIds && memberIds.length > 0) {
        const userIds = memberIds.map((m) => m.user_id);

        const { data, error: error2 } = await supabase
          .from("profiles")
          .select("id, username, status, avatar")
          .in("id", userIds);

        if (error2) throw error2;
        setMembers(
          data?.map((p: any) => ({
            id: p.id,
            username: p.username,
            status: p.status || "offline",
            avatar: p.avatar,
          })) || []
        );
      }
    } catch (err) {
      console.error("Error fetching members:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const statusColors = {
    online: "bg-green-500",
    idle: "bg-yellow-500",
    dnd: "bg-red-500",
    offline: "bg-gray-500",
  };

  if (!selectedServer) {
    return (
      <div className="w-64 bg-[#2b2d31] border-l border-[#1e1f22] flex flex-col overflow-hidden">
        <div className="px-4 py-3 border-b border-[#1e1f22] h-14 flex items-center font-semibold text-white">
          Members
        </div>
        <div className="flex-1 flex items-center justify-center text-gray-400">
          No server selected
        </div>
      </div>
    );
  }

  return (
    <div className="w-64 bg-[#2b2d31] border-l border-[#1e1f22] flex flex-col overflow-hidden">
      {/* Header */}
      <div className="px-4 py-3 border-b border-[#1e1f22] h-14 flex items-center justify-between font-semibold text-white">
        <div className="flex items-center gap-2">
          <Users size={18} />
          <span>Members</span>
        </div>
        <span className="text-xs text-gray-400 font-normal">{members.length}</span>
      </div>

      {/* Members List */}
      <div className="flex-1 overflow-y-auto px-2 py-3">
        {isLoading ? (
          <div className="text-center text-gray-400 text-sm py-4">Loading...</div>
        ) : members.length === 0 ? (
          <div className="text-center text-gray-400 text-sm py-4">No members</div>
        ) : (
          members.map((member) => (
            <div
              key={member.id}
              className="px-2 py-2 rounded flex items-center gap-3 hover:bg-[#313338] transition cursor-pointer group"
            >
              {/* Avatar with Status */}
              <div className="relative flex-shrink-0">
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xs">
                  {member.username[0]?.toUpperCase() || "?"}
                </div>
                <div
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-[#2b2d31] ${
                    statusColors[member.status as keyof typeof statusColors]
                  }`}
                  title={member.status}
                />
              </div>

              {/* Username */}
              <span className="text-sm text-gray-200 truncate font-medium">
                {member.username}
              </span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
