import express from "express";
import { supabase } from "../lib/supabase";
import { AuthRequest, asyncHandler } from "../middleware";

const router = express.Router();

// Get messages for channel
router.get(
  "/",
  asyncHandler(async (req: AuthRequest, res) => {
    const { channel_id } = req.query;
    const { limit = 50, before } = req.query;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!channel_id) {
      return res.status(400).json({ error: "Channel ID is required" });
    }

    // Check if user is member of server
    const { data: channel } = await supabase
      .from("channels")
      .select("server_id, servers!inner(members)")
      .eq("id", channel_id)
      .single();

    if (!channel) {
      return res.status(404).json({ error: "Channel not found" });
    }

    const serverData = channel as any;
    if (!serverData.servers?.members || !serverData.servers.members.includes(userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    let query = supabase
      .from("messages")
      .select("*, profiles(*)")
      .eq("channel_id", channel_id)
      .order("created_at", { ascending: false })
      .limit(Number(limit));

    if (before) {
      query = query.lt("created_at", before as string);
    }

    const { data: messages, error } = await query;

    if (error) throw error;
    res.json(messages || []);
  })
);

// Create message
router.post(
  "/",
  asyncHandler(async (req: AuthRequest, res) => {
    const { content, channel_id } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Validation
    if (!content || !channel_id) {
      return res.status(400).json({ error: "Content and channel_id are required" });
    }

    if (content.length > 4000) {
      return res.status(400).json({ error: "Message too long (max 4000 characters)" });
    }

    if (content.trim().length === 0) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    // Check if user is member of server
    const { data: channel } = await supabase
      .from("channels")
      .select("server_id, servers!inner(members)")
      .eq("id", channel_id)
      .single();

    if (!channel) {
      return res.status(404).json({ error: "Channel not found" });
    }

    const serverData = channel as any;
    if (!serverData.servers?.members || !serverData.servers.members.includes(userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { data: message, error } = await supabase
      .from("messages")
      .insert({
        content: content.trim(),
        channel_id,
        author_id: userId,
      })
      .select("*, profiles(*)")
      .single();

    if (error) throw error;
    res.status(201).json(message);
  })
);

// Edit message
router.put(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const { content } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!content) {
      return res.status(400).json({ error: "Content is required" });
    }

    if (content.length > 4000) {
      return res.status(400).json({ error: "Message too long (max 4000 characters)" });
    }

    if (content.trim().length === 0) {
      return res.status(400).json({ error: "Message cannot be empty" });
    }

    // Check if user is author
    const { data: message } = await supabase
      .from("messages")
      .select("*")
      .eq("id", id)
      .single();

    if (!message) {
      return res.status(404).json({ error: "Message not found" });
    }

    if (message.author_id !== userId) {
      return res.status(403).json({ error: "Can only edit your own messages" });
    }

    const { data: updatedMessage, error } = await supabase
      .from("messages")
      .update({
        content: content.trim(),
        edited_at: new Date().toISOString(),
      })
      .eq("id", id)
      .select("*, profiles(*)")
      .single();

    if (error) throw error;
    res.json(updatedMessage);
  })
);

// Delete message
router.delete(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Check if user is author or has permission
    const { data: message } = await supabase
      .from("messages")
      .select("*, channels(server_id)")
      .eq("id", id)
      .single();

    if (!message) {
      return res.status(404).json({ error: "Message not found" });
    }

    const isAuthor = message.author_id === userId;

    // Check if user is admin/moderator of server
    const { data: member } = await supabase
      .from("server_members")
      .select("role")
      .eq("server_id", message.channels?.server_id)
      .eq("user_id", userId)
      .single();

    const isAdmin = member && (member.role === "admin" || member.role === "moderator");

    if (!isAuthor && !isAdmin) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { error } = await supabase
      .from("messages")
      .update({ deleted_at: new Date().toISOString() })
      .eq("id", id);

    if (error) throw error;
    res.json({ message: "Message deleted successfully" });
  })
);

export default router;
