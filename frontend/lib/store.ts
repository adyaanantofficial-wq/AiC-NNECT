import { create } from "zustand";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3001/api";

export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  status: "online" | "idle" | "dnd" | "offline";
}

export interface Server {
  id: string;
  name: string;
  icon?: string;
  owner_id: string;
  members: string[];
  channels?: Channel[];
  created_at: string;
}

export interface Channel {
  id: string;
  name: string;
  type: "text" | "voice";
  server_id: string;
  description?: string;
  created_at: string;
}

export interface Message {
  id: string;
  content: string;
  author_id: string;
  channel_id: string;
  created_at: string;
  edited_at?: string;
  deleted_at?: string;
  profiles?: User;
}

interface AuthStore {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (username: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: null,
  token: localStorage.getItem("token"),
  isLoading: false,
  error: null,
  login: async (email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Login failed");
      }
      
      if (data.token && data.user) {
        localStorage.setItem("token", data.token);
        set({ user: data.user, token: data.token });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Login failed" });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  register: async (username: string, email: string, password: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password }),
      });
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Registration failed");
      }
      
      if (data.token && data.user) {
        localStorage.setItem("token", data.token);
        set({ user: data.user, token: data.token });
      }
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Registration failed" });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  logout: async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        await fetch(`${API_URL}/auth/logout`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });
      }
    } catch (error) {
      console.error("Logout error:", error);
    } finally {
      localStorage.removeItem("token");
      set({ user: null, token: null });
    }
  },
  checkAuth: async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      set({ user: null, token: null });
      return;
    }
    
    try {
      const response = await fetch(`${API_URL}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        set({ user: data.user, token });
      } else {
        localStorage.removeItem("token");
        set({ user: null, token: null });
      }
    } catch (error) {
      localStorage.removeItem("token");
      set({ user: null, token: null });
    }
  },
  setUser: (user) => set({ user }),
  setToken: (token) => {
    if (token) localStorage.setItem("token", token);
    else localStorage.removeItem("token");
    set({ token });
  },
}));

interface ServerStore {
  servers: Server[];
  currentServer: Server | null;
  channels: Channel[];
  isLoading: boolean;
  error: string | null;
  fetchServers: () => Promise<void>;
  fetchServer: (serverId: string) => Promise<void>;
  createServer: (name: string, icon?: string) => Promise<void>;
  setServers: (servers: Server[]) => void;
  setCurrentServer: (server: Server | null) => void;
  setChannels: (channels: Channel[]) => void;
}

export const useServerStore = create<ServerStore>((set, get) => ({
  servers: [],
  currentServer: null,
  channels: [],
  isLoading: false,
  error: null,
  fetchServers: async () => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/servers`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error("Failed to fetch servers");
      }
      
      const data = await response.json();
      set({ servers: data || [] });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to fetch servers" });
    } finally {
      set({ isLoading: false });
    }
  },
  fetchServer: async (serverId: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/servers/${serverId}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error("Failed to fetch server");
      }
      
      const data = await response.json();
      set({ currentServer: data, channels: data.channels || [] });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to fetch server" });
    } finally {
      set({ isLoading: false });
    }
  },
  createServer: async (name: string, icon?: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/servers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ name, icon }),
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create server");
      }
      
      const data = await response.json();
      set((state) => ({ servers: [...state.servers, data] }));
      await get().fetchServers();
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to create server" });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },
  setServers: (servers) => set({ servers }),
  setCurrentServer: (server) => set({ currentServer: server }),
  setChannels: (channels) => set({ channels }),
}));

interface ChatStore {
  messages: Message[];
  currentChannel: Channel | null;
  typingUsers: string[];
  isLoading: boolean;
  error: string | null;
  fetchMessages: (channelId: string) => Promise<void>;
  sendMessage: (content: string, channelId: string) => Promise<void>;
  addMessage: (message: Message) => void;
  setMessages: (messages: Message[]) => void;
  setCurrentChannel: (channel: Channel | null) => void;
  addTypingUser: (userId: string) => void;
  removeTypingUser: (userId: string) => void;
}

export const useChatStore = create<ChatStore>((set, get) => ({
  messages: [],
  currentChannel: null,
  typingUsers: [],
  isLoading: false,
  error: null,
  fetchMessages: async (channelId: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${API_URL}/messages?channel_id=${channelId}&limit=50`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      
      if (!response.ok) {
        throw new Error("Failed to fetch messages");
      }
      
      const data = await response.json();
      set({ messages: data?.reverse() || [] });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to fetch messages" });
    } finally {
      set({ isLoading: false });
    }
  },
  sendMessage: async (content: string, channelId: string) => {
    const token = localStorage.getItem("token");
    if (!token) return;
    
    try {
      const response = await fetch(`${API_URL}/messages`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ content, channel_id: channelId }),
      });
      
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to send message");
      }
      
      const data = await response.json();
      set((state) => ({ messages: [...state.messages, data] }));
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Failed to send message" });
      throw error;
    }
  },
  addMessage: (message) =>
    set((state) => ({ messages: [...state.messages, message] })),
  setMessages: (messages) => set({ messages }),
  setCurrentChannel: (channel) => set({ currentChannel: channel }),
  addTypingUser: (userId) =>
    set((state) => ({
      typingUsers: [...new Set([...state.typingUsers, userId])],
    })),
  removeTypingUser: (userId) =>
    set((state) => ({
      typingUsers: state.typingUsers.filter((id) => id !== userId),
    })),
}));
