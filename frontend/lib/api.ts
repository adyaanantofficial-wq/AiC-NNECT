import type { Message, Server, Channel, User } from "./store";
import { createClient } from "./supabase-client";

const API_URL = "http://localhost:3001/api";

export const api = {
  auth: {
    login: async (email: string, password: string) => {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      return data;
    },

    register: async (username: string, email: string, password: string) => {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { username } },
      });
      if (error) throw error;
      return data;
    },

    logout: async () => {
      const supabase = createClient();
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      return { success: true };
    },
  },

  servers: {
    list: async (token?: string) => {
      const supabase = createClient();
      const { data, error } = await supabase.from("servers").select("*");
      if (error) throw error;
      return data;
    },

    create: async (data: { name: string; icon?: string }, token?: string) => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: server, error } = await supabase
        .from("servers")
        .insert({
          name: data.name,
          icon: data.icon,
          owner_id: user.id,
          members: [user.id],
        })
        .select()
        .single();

      if (error) throw error;
      return server;
    },

    get: async (serverId: string, token?: string) => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("servers")
        .select("*")
        .eq("id", serverId)
        .single();

      if (error) throw error;
      return data;
    },
  },

  channels: {
    list: async (serverId: string, token?: string) => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("channels")
        .select("*")
        .eq("server_id", serverId);

      if (error) throw error;
      return data;
    },

    create: async (
      data: { name: string; type: "text" | "voice"; serverId: string },
      token?: string
    ) => {
      const supabase = createClient();
      const { data: channel, error } = await supabase
        .from("channels")
        .insert({
          name: data.name,
          type: data.type,
          server_id: data.serverId,
        })
        .select()
        .single();

      if (error) throw error;
      return channel;
    },
  },

  messages: {
    list: async (channelId: string, token?: string) => {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("messages")
        .select("*, profiles(*)")
        .eq("channel_id", channelId)
        .order("created_at", { ascending: true });

      if (error) throw error;
      return data;
    },

    create: async (
      data: { content: string; channelId: string },
      token?: string
    ) => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) throw new Error("Not authenticated");

      const { data: message, error } = await supabase
        .from("messages")
        .insert({
          content: data.content,
          channel_id: data.channelId,
          author_id: user.id,
        })
        .select("*, profiles(*)")
        .single();

      if (error) throw error;
      return message;
    },
  },
};
