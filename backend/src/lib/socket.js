import express from "express";
import http from "http";
import { Server } from "socket.io";

const app = express();
const server = http.createServer(app);

const allowedOrigin = process.env.FRONTEND_URL || "http://localhost:5173";
const io = new Server(server, {
  cors: {
    origin: [allowedOrigin],
    credentials: true,
  },
  pingInterval: 10000,
  pingTimeout: 5000,
});

// Map of userId -> Set of active socket IDs
const userSocketMap = new Map();

function getRecieverSocketid(userId) {
  const sockets = userSocketMap.get(String(userId));
  if (sockets && sockets.size > 0) {
    return Array.from(sockets)[0];
  }
  return undefined;
}

io.on("connection", (socket) => {
  const userId = socket.handshake.query.userId;
  if (userId) {
    const userIdStr = String(userId);
    if (!userSocketMap.has(userIdStr)) {
      userSocketMap.set(userIdStr, new Set());
    }
    userSocketMap.get(userIdStr).add(socket.id);
    socket.join(userIdStr);
  }

  io.emit("getOnlineUsers", Array.from(userSocketMap.keys()));

  socket.on("disconnect", () => {
    if (userId) {
      const userIdStr = String(userId);
      const userSockets = userSocketMap.get(userIdStr);
      if (userSockets) {
        userSockets.delete(socket.id);
        if (userSockets.size === 0) {
          userSocketMap.delete(userIdStr);
        }
      }
    }
    io.emit("getOnlineUsers", Array.from(userSocketMap.keys()));
  });
});

export { app, server, io, getRecieverSocketid, userSocketMap };

