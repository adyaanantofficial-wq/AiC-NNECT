"use client";

import ServerBar from "@/components/ServerBar";
import ChannelList from "@/components/ChannelList";
import ChatArea from "@/components/ChatArea";
import MembersList from "@/components/MembersList";
import { ServerProvider } from "@/lib/server-context";
import { SupabaseAuthProvider } from "@/components/SupabaseAuthProvider";
import { AppNavbar } from "@/components/AppNavbar";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SupabaseAuthProvider>
      <ServerProvider>
        <AppNavbar />
        <div className="flex h-[calc(100vh-64px)] bg-black pt-0 overflow-hidden">
          {/* Server List - Hidden on mobile, visible on lg */}
          <div className="hidden lg:flex bg-gray-900 border-r border-gray-700 w-20 flex-col items-center py-4 overflow-y-auto">
            <ServerBar />
          </div>

          {/* Channel List - Hidden on mobile, visible on md */}
          <div className="hidden md:flex flex-col bg-gray-800 border-r border-gray-700 w-60 overflow-hidden">
            <ChannelList />
          </div>

          {/* Chat Area - Full width on mobile */}
          <div className="flex-1 flex flex-col bg-gray-900 overflow-hidden">
            <ChatArea />
            {children}
          </div>

          {/* Members List - Hidden on mobile, visible on xl */}
          <div className="hidden xl:flex flex-col bg-gray-800 border-l border-gray-700 w-64 overflow-hidden">
            <MembersList />
          </div>
        </div>
      </ServerProvider>
    </SupabaseAuthProvider>
  );
}
