"use client";

import React, { useState, useEffect, useRef } from "react";
import { useServers } from "@/lib/server-context";
import { useSupabaseAuth } from "@/lib/supabase-auth-store";
import { createClient } from "@/lib/supabase-client";
import { Hash, Send, AtSign } from "lucide-react";
import { formatDistanceToNow } from "date-fns";

interface Message {
  id: string;
  channel_id: string;
  author_id: string;
  content: string;
  created_at: string;
  edited_at?: string;
  profiles?: { username: string; avatar?: string };
}

export default function ChatArea() {
  const { selectedChannel } = useServers();
  const { user } = useSupabaseAuth();
  const supabase = createClient();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load messages
  useEffect(() => {
    if (selectedChannel) {
      loadMessages();
      // Set up real-time subscription
      const subscription = supabase
        .channel(`messages:${selectedChannel.id}`)
        .on(
          "postgres_changes",
          {
            event: "*",
            schema: "public",
            table: "messages",
            filter: `channel_id=eq.${selectedChannel.id}`,
          },
          (payload) => {
            if (payload.eventType === "INSERT") {
              setMessages((prev) => [...prev, payload.new as Message]);
            }
          }
        )
        .subscribe();

      return () => {
        subscription.unsubscribe();
      };
    }
  }, [selectedChannel]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const loadMessages = async () => {
    if (!selectedChannel) return;

    setIsLoading(true);
    try {
      const { data, error } = await supabase
        .from("messages")
        .select(
          `
          *,
          profiles:author_id(username, avatar)
        `
        )
        .eq("channel_id", selectedChannel.id)
        .order("created_at", { ascending: true })
        .limit(50);

      if (error) throw error;
      setMessages(data || []);
    } catch (err) {
      console.error("Error loading messages:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || !selectedChannel || !user || isSending) return;

    setIsSending(true);
    try {
      const { error } = await supabase.from("messages").insert({
        channel_id: selectedChannel.id,
        author_id: user.id,
        content: input.trim(),
      });

      if (error) throw error;
      setInput("");
    } catch (err) {
      console.error("Error sending message:", err);
    } finally {
      setIsSending(false);
    }
  };

  if (!selectedChannel) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#1e1f22]">
        <div className="text-center">
          <Hash className="mx-auto mb-4 text-gray-600" size={48} />
          <h3 className="text-xl font-bold text-white mb-2">Select a Channel</h3>
          <p className="text-gray-400">Choose a channel to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col bg-[#1e1f22] overflow-hidden">
      {/* Header */}
      <div className="border-b border-[#313338] px-6 py-4 flex items-center gap-3 shadow-sm bg-[#2b2d31]">
        <Hash className="text-gray-400" size={24} />
        <div>
          <h2 className="text-lg font-semibold text-white">{selectedChannel.name}</h2>
          {selectedChannel.description && (
            <p className="text-sm text-gray-400">{selectedChannel.description}</p>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-400">Loading messages...</div>
          </div>
        ) : messages.length === 0 ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <Hash className="mx-auto mb-4 text-gray-600" size={48} />
              <p className="text-lg font-semibold text-white mb-2">
                Welcome to #{selectedChannel.name}
              </p>
              <p className="text-gray-400">Start the conversation by sending a message!</p>
            </div>
          </div>
        ) : (
          messages.map((msg) => {
            const author = msg.profiles || { username: "Unknown" };
            const isOwnMessage = msg.author_id === user?.id;

            return (
              <div key={msg.id} className="group hover:bg-[#313338] -mx-6 px-6 py-2 rounded transition">
                <div className="flex gap-4">
                  {/* Avatar */}
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex-shrink-0 flex items-center justify-center text-white font-bold text-sm">
                    {author.username?.[0]?.toUpperCase() || "?"}
                  </div>

                  {/* Message Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-2">
                      <span
                        className={`font-semibold text-sm ${
                          isOwnMessage ? "text-blue-400" : "text-gray-100"
                        }`}
                      >
                        {author.username}
                      </span>
                      <span className="text-xs text-gray-500">
                        {formatDistanceToNow(new Date(msg.created_at), {
                          addSuffix: true,
                        })}
                      </span>
                      {msg.edited_at && (
                        <span className="text-xs text-gray-600">(edited)</span>
                      )}
                    </div>
                    <p className="text-white text-sm mt-1 break-words">{msg.content}</p>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-[#313338] px-6 py-4 bg-[#2b2d31]">
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Message #${selectedChannel.name}`}
            className="flex-1 px-4 py-2 bg-[#1e1f22] border border-[#404249] rounded-lg focus:outline-none focus:border-blue-500 transition text-white placeholder-gray-500"
            disabled={isSending}
          />
          <button
            type="submit"
            disabled={!input.trim() || isSending}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} className="text-white" />
          </button>
        </form>
      </div>
    </div>
  );
}
                    <p className="text-gray-100 text-sm break-words whitespace-pre-wrap">
                      {msg.content}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSend}
        className="border-t border-discord-700 px-4 py-3"
      >
        <div className="flex items-center gap-2 bg-discord-800 rounded px-3 py-2">
          <button
            type="button"
            className="text-gray-400 hover:text-white transition"
            title="Add attachment"
          >
            <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48" />
            </svg>
          </button>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={`Message #${currentChannel.name}`}
            className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
            maxLength={4000}
          />
          <button
            type="submit"
            disabled={!input.trim()}
            className="text-gray-400 hover:text-white transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={20} />
          </button>
        </div>
      </form>
    </div>
  );
}

function Hash({ size, className }: { size: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="4" y1="9" x2="20" y2="9" />
      <line x1="4" y1="15" x2="20" y2="15" />
      <line x1="10" y1="3" x2="8" y2="21" />
      <line x1="16" y1="3" x2="14" y2="21" />
    </svg>
  );
}
