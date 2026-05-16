import { Server as SocketIOServer, Socket } from "socket.io";
import jwt from "jsonwebtoken";
import { supabase } from "../lib/supabase";

interface AuthenticatedSocket extends Socket {
  userId?: string;
  userEmail?: string;
}

export const initializeSocketHandlers = (io: SocketIOServer) => {
  // Authentication middleware for Socket.io
  io.use(async (socket: any, next) => {
    try {
      const token = socket.handshake.auth.token;
      if (!token) {
        return next(new Error("Authentication error"));
      }

      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "your-secret-key"
      ) as { userId: string; email: string };

      socket.userId = decoded.userId;
      socket.userEmail = decoded.email;
      next();
    } catch (error) {
      next(new Error("Authentication error"));
    }
  });

  io.on("connection", (socket: AuthenticatedSocket) => {
    console.log("User connected:", socket.id, "User ID:", socket.userId);

    if (!socket.userId) {
      socket.disconnect();
      return;
    }

    // Update user status to online
    updateUserStatus(socket.userId, "online");

    // Join server room
    socket.on("join-server", async (serverId: string) => {
      try {
        // Verify user is member of server
        const { data: server } = await supabase
          .from("servers")
          .select("members")
          .eq("id", serverId)
          .single();

        if (server && server.members.includes(socket.userId!)) {
          socket.join(`server:${serverId}`);
          socket.emit("joined-server", { serverId });

          // Notify others in server
          socket.to(`server:${serverId}`).emit("user-joined-server", {
            userId: socket.userId,
            serverId,
          });
        }
      } catch (error) {
        console.error("Join server error:", error);
      }
    });

    // Leave server room
    socket.on("leave-server", (serverId: string) => {
      socket.leave(`server:${serverId}`);
      socket.to(`server:${serverId}`).emit("user-left-server", {
        userId: socket.userId,
        serverId,
      });
    });

    // Join channel room
    socket.on("join-channel", async (channelId: string) => {
      try {
        // Verify user has access to channel
        const { data: channel } = await supabase
          .from("channels")
          .select("server_id, servers(members)")
          .eq("id", channelId)
          .single();

        const channelData = channel as any;
        if (channelData && channelData.servers?.members.includes(socket.userId!)) {
          socket.join(`channel:${channelId}`);
          socket.emit("joined-channel", { channelId });
        }
      } catch (error) {
        console.error("Join channel error:", error);
      }
    });

    // Leave channel room
    socket.on("leave-channel", (channelId: string) => {
      socket.leave(`channel:${channelId}`);
    });

    // Send message
    socket.on("send-message", async (data: { content: string; channelId: string }) => {
      try {
        const { content, channelId } = data;

        // Validate
        if (!content || !channelId) {
          return;
        }

        if (content.length > 4000) {
          return;
        }

        // Verify user has access to channel
        const { data: channel } = await supabase
          .from("channels")
          .select("server_id, servers!inner(members)")
          .eq("id", channelId)
          .single();

        const channelData = channel as any;
        if (!channelData || !channelData.servers?.members.includes(socket.userId!)) {
          return;
        }

        // Create message in database
        const { data: message, error } = await supabase
          .from("messages")
          .insert({
            content: content.trim(),
            channel_id: channelId,
            author_id: socket.userId!,
          })
          .select("*, profiles(*)")
          .single();

        if (error) throw error;

        // Broadcast to all users in channel
        io.to(`channel:${channelId}`).emit("receive-message", message);
      } catch (error) {
        console.error("Send message error:", error);
      }
    });

    // User typing
    socket.on("user-typing", (data: { channelId: string }) => {
      socket.to(`channel:${data.channelId}`).emit("user-typing", {
        userId: socket.userId,
        channelId: data.channelId,
      });
    });

    // User stop typing
    socket.on("user-stop-typing", (data: { channelId: string }) => {
      socket.to(`channel:${data.channelId}`).emit("user-stop-typing", {
        userId: socket.userId,
        channelId: data.channelId,
      });
    });

    // Update status
    socket.on("update-status", async (status: "online" | "idle" | "dnd" | "offline") => {
      await updateUserStatus(socket.userId!, status);
      // Broadcast to all servers user is in
      // This would require getting user's servers first
    });

    // Disconnect
    socket.on("disconnect", async () => {
      console.log("User disconnected:", socket.id);
      if (socket.userId) {
        await updateUserStatus(socket.userId, "offline");
      }
    });
  });
};

// Helper function to update user status
async function updateUserStatus(userId: string, status: "online" | "idle" | "dnd" | "offline") {
  try {
    await supabase
      .from("profiles")
      .update({ status })
      .eq("id", userId);
  } catch (error) {
    console.error("Update status error:", error);
  }
}
