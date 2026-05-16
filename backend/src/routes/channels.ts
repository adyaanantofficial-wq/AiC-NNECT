import express from "express";
import { supabase } from "../lib/supabase";
import { AuthRequest, asyncHandler } from "../middleware";

const router = express.Router();

// Get all channels for server
router.get(
  "/",
  asyncHandler(async (req: AuthRequest, res) => {
    const { server_id } = req.query;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    if (!server_id) {
      return res.status(400).json({ error: "Server ID is required" });
    }

    // Check if user is member of server
    const { data: server } = await supabase
      .from("servers")
      .select("members")
      .eq("id", server_id)
      .single();

    if (!server || !server.members.includes(userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { data: channels, error } = await supabase
      .from("channels")
      .select("*")
      .eq("server_id", server_id)
      .order("created_at", { ascending: true });

    if (error) throw error;
    res.json(channels || []);
  })
);

// Create channel
router.post(
  "/",
  asyncHandler(async (req: AuthRequest, res) => {
    const { name, type, server_id, description } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Validation
    if (!name || !type || !server_id) {
      return res.status(400).json({ error: "Name, type, and server_id are required" });
    }

    if (!["text", "voice"].includes(type)) {
      return res.status(400).json({ error: "Type must be 'text' or 'voice'" });
    }

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ error: "Channel name must be between 2 and 100 characters" });
    }

    // Check if user is member of server
    const { data: server } = await supabase
      .from("servers")
      .select("*")
      .eq("id", server_id)
      .single();

    if (!server) {
      return res.status(404).json({ error: "Server not found" });
    }

    if (!server.members.includes(userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { data: channel, error } = await supabase
      .from("channels")
      .insert({
        name,
        type,
        server_id,
        description: description || null,
      })
      .select()
      .single();

    if (error) throw error;
    res.status(201).json(channel);
  })
);

// Get channel by ID
router.get(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: channel, error } = await supabase
      .from("channels")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;

    if (!channel) {
      return res.status(404).json({ error: "Channel not found" });
    }

    // Check if user is member of server
    const { data: server } = await supabase
      .from("servers")
      .select("members")
      .eq("id", channel.server_id)
      .single();

    if (!server || !server.members.includes(userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    res.json(channel);
  })
);

// Update channel
router.put(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const { name, description } = req.body;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: channel } = await supabase
      .from("channels")
      .select("*, servers(*)")
      .eq("id", id)
      .single();

    if (!channel) {
      return res.status(404).json({ error: "Channel not found" });
    }

    // Check if user is owner or admin of server
    const { data: member } = await supabase
      .from("server_members")
      .select("role")
      .eq("server_id", channel.server_id)
      .eq("user_id", userId)
      .single();

    const isAdmin = member && (member.role === "admin" || member.role === "moderator");
    const isOwner = channel.servers?.owner_id === userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ error: "Access denied" });
    }

    const updateData: any = {};
    if (name) {
      if (name.length < 2 || name.length > 100) {
        return res.status(400).json({ error: "Channel name must be between 2 and 100 characters" });
      }
      updateData.name = name;
    }
    if (description !== undefined) {
      updateData.description = description;
    }

    const { data: updatedChannel, error } = await supabase
      .from("channels")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    res.json(updatedChannel);
  })
);

// Delete channel
router.delete(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: channel } = await supabase
      .from("channels")
      .select("*, servers(*)")
      .eq("id", id)
      .single();

    if (!channel) {
      return res.status(404).json({ error: "Channel not found" });
    }

    // Check if user is owner or admin of server
    const { data: member } = await supabase
      .from("server_members")
      .select("role")
      .eq("server_id", channel.server_id)
      .eq("user_id", userId)
      .single();

    const isAdmin = member && (member.role === "admin" || member.role === "moderator");
    const isOwner = channel.servers?.owner_id === userId;

    if (!isAdmin && !isOwner) {
      return res.status(403).json({ error: "Access denied" });
    }

    const { error } = await supabase.from("channels").delete().eq("id", id);

    if (error) throw error;
    res.json({ message: "Channel deleted successfully" });
  })
);

export default router;
