import express from "express";
import { supabase } from "../lib/supabase";
import { AuthRequest, asyncHandler } from "../middleware";
import validator from "validator";

const router = express.Router();

// Get all servers for user
router.get(
  "/",
  asyncHandler(async (req: AuthRequest, res) => {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: servers, error } = await supabase
      .from("servers")
      .select("*")
      .contains("members", [userId])
      .order("created_at", { ascending: false });

    if (error) throw error;
    res.json(servers || []);
  })
);

// Create server
router.post(
  "/",
  asyncHandler(async (req: AuthRequest, res) => {
    const userId = req.userId;
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { name, icon } = req.body;

    // Validation
    if (!name) {
      return res.status(400).json({ error: "Server name is required" });
    }

    if (name.length < 2 || name.length > 100) {
      return res.status(400).json({ error: "Server name must be between 2 and 100 characters" });
    }

    if (icon && !validator.isURL(icon)) {
      return res.status(400).json({ error: "Invalid icon URL" });
    }

    const { data: server, error } = await supabase
      .from("servers")
      .insert({
        name,
        icon: icon || null,
        owner_id: userId,
        members: [userId],
      })
      .select()
      .single();

    if (error) throw error;

    // Add owner as server member with admin role
    await supabase.from("server_members").insert({
      server_id: server.id,
      user_id: userId,
      role: "admin",
    });

    res.status(201).json(server);
  })
);

// Get server by ID
router.get(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: server, error } = await supabase
      .from("servers")
      .select("*")
      .eq("id", id)
      .single();

    if (error) throw error;

    if (!server) {
      return res.status(404).json({ error: "Server not found" });
    }

    // Check if user is a member
    if (!server.members.includes(userId)) {
      return res.status(403).json({ error: "Access denied" });
    }

    // Get channels for server
    const { data: channels } = await supabase
      .from("channels")
      .select("*")
      .eq("server_id", id)
      .order("created_at", { ascending: true });

    res.json({ ...server, channels: channels || [] });
  })
);

// Update server
router.put(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;
    const { name, icon } = req.body;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Check if user is owner
    const { data: server } = await supabase
      .from("servers")
      .select("*")
      .eq("id", id)
      .single();

    if (!server) {
      return res.status(404).json({ error: "Server not found" });
    }

    if (server.owner_id !== userId) {
      return res.status(403).json({ error: "Only owner can update server" });
    }

    const updateData: any = {};
    if (name) {
      if (name.length < 2 || name.length > 100) {
        return res.status(400).json({ error: "Server name must be between 2 and 100 characters" });
      }
      updateData.name = name;
    }
    if (icon !== undefined) {
      if (icon && !validator.isURL(icon)) {
        return res.status(400).json({ error: "Invalid icon URL" });
      }
      updateData.icon = icon;
    }

    const { data: updatedServer, error } = await supabase
      .from("servers")
      .update(updateData)
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;
    res.json(updatedServer);
  })
);

// Delete server
router.delete(
  "/:id",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    // Check if user is owner
    const { data: server } = await supabase
      .from("servers")
      .select("*")
      .eq("id", id)
      .single();

    if (!server) {
      return res.status(404).json({ error: "Server not found" });
    }

    if (server.owner_id !== userId) {
      return res.status(403).json({ error: "Only owner can delete server" });
    }

    const { error } = await supabase.from("servers").delete().eq("id", id);

    if (error) throw error;
    res.json({ message: "Server deleted successfully" });
  })
);

// Join server
router.post(
  "/:id/join",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: server } = await supabase
      .from("servers")
      .select("*")
      .eq("id", id)
      .single();

    if (!server) {
      return res.status(404).json({ error: "Server not found" });
    }

    if (server.members.includes(userId)) {
      return res.status(400).json({ error: "Already a member" });
    }

    // Add user to members
    const { data: updatedServer, error } = await supabase
      .from("servers")
      .update({ members: [...server.members, userId] })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    // Add user as server member
    await supabase.from("server_members").insert({
      server_id: id,
      user_id: userId,
      role: "member",
    });

    res.json(updatedServer);
  })
);

// Leave server
router.post(
  "/:id/leave",
  asyncHandler(async (req: AuthRequest, res) => {
    const { id } = req.params;
    const userId = req.userId;

    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    const { data: server } = await supabase
      .from("servers")
      .select("*")
      .eq("id", id)
      .single();

    if (!server) {
      return res.status(404).json({ error: "Server not found" });
    }

    if (server.owner_id === userId) {
      return res.status(400).json({ error: "Owner cannot leave server" });
    }

    if (!server.members.includes(userId)) {
      return res.status(400).json({ error: "Not a member" });
    }

    // Remove user from members
    const { data: updatedServer, error } = await supabase
      .from("servers")
      .update({ members: server.members.filter((m: string) => m !== userId) })
      .eq("id", id)
      .select()
      .single();

    if (error) throw error;

    // Remove from server_members
    await supabase
      .from("server_members")
      .delete()
      .eq("server_id", id)
      .eq("user_id", userId);

    res.json(updatedServer);
  })
);

export default router;
