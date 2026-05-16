"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase-client";
import { useSupabaseAuth } from "@/lib/supabase-auth-store";

interface Server {
  id: string;
  name: string;
  icon?: string;
  owner_id: string;
  members: string[];
  created_at: string;
  updated_at: string;
}

interface Channel {
  id: string;
  name: string;
  type: "text" | "voice";
  server_id: string;
  description?: string;
  created_at: string;
  updated_at: string;
}

interface ServerContextType {
  servers: Server[];
  selectedServer: Server | null;
  channels: Channel[];
  selectedChannel: Channel | null;
  setSelectedServer: (server: Server | null) => void;
  setSelectedChannel: (channel: Channel | null) => void;
  createServer: (name: string) => Promise<void>;
  createChannel: (channelName: string, type: "text" | "voice") => Promise<void>;
  loadServers: () => Promise<void>;
  loadChannels: (serverId: string) => Promise<void>;
  isLoading: boolean;
}

const ServerContext = createContext<ServerContextType | undefined>(undefined);

export function ServerProvider({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const { user } = useSupabaseAuth();
  const [servers, setServers] = useState<Server[]>([]);
  const [selectedServer, setSelectedServer] = useState<Server | null>(null);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<Channel | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load servers on mount
  useEffect(() => {
    if (user) {
      loadServers();
    }
  }, [user]);

  const loadServers = async () => {
    if (!user) return;
    
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("servers")
        .select("*")
        .contains("members", [user.id]);

      if (error) throw error;
      setServers(data || []);

      // Auto-select first server
      if (data && data.length > 0 && !selectedServer) {
        setSelectedServer(data[0]);
        await loadChannels(data[0].id);
      }
    } catch (err) {
      console.error("Error loading servers:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const loadChannels = async (serverId: string) => {
    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("channels")
        .select("*")
        .eq("server_id", serverId)
        .order("created_at");

      if (error) throw error;
      setChannels(data || []);

      // Auto-select first channel
      if (data && data.length > 0) {
        setSelectedChannel(data[0]);
      }
    } catch (err) {
      console.error("Error loading channels:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const createServer = async (name: string) => {
    if (!user) return;

    try {
      setIsLoading(true);
      const newServer: Server = {
        id: crypto.randomUUID(),
        name,
        owner_id: user.id,
        members: [user.id],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase.from("servers").insert(newServer);

      if (error) throw error;

      // Add member record
      await supabase.from("server_members").insert({
        server_id: newServer.id,
        user_id: user.id,
        role: "owner",
      });

      setServers([...servers, newServer]);
      setSelectedServer(newServer);
    } catch (err) {
      console.error("Error creating server:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const createChannel = async (channelName: string, type: "text" | "voice") => {
    if (!selectedServer) return;

    try {
      setIsLoading(true);
      const newChannel: Channel = {
        id: crypto.randomUUID(),
        name: channelName,
        type,
        server_id: selectedServer.id,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };

      const { error } = await supabase.from("channels").insert(newChannel);

      if (error) throw error;

      setChannels([...channels, newChannel]);
      setSelectedChannel(newChannel);
    } catch (err) {
      console.error("Error creating channel:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ServerContext.Provider
      value={{
        servers,
        selectedServer,
        channels,
        selectedChannel,
        setSelectedServer,
        setSelectedChannel,
        createServer,
        createChannel,
        loadServers,
        loadChannels,
        isLoading,
      }}
    >
      {children}
    </ServerContext.Provider>
  );
}

export function useServers() {
  const context = useContext(ServerContext);
  if (!context) {
    throw new Error("useServers must be used within ServerProvider");
  }
  return context;
}
