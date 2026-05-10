import { Server } from "socket.io";
import notificationSocket from "../sockets/notification.socket.js";

const connectedUsers = new Map();
let ioInstance = null;

export const registerUserSocket = (
  userId,
  socketId
) => {
  connectedUsers.set(String(userId), socketId);
};

export const unregisterUserSocket = (socketId) => {
  for (const [
    userId,
    registeredSocketId,
  ] of connectedUsers.entries()) {
    if (registeredSocketId === socketId) {
      connectedUsers.delete(userId);
      break;
    }
  }
};

export const emitNotificationToUser = (
  userId,
  payload
) => {
  const socketId = connectedUsers.get(
    String(userId)
  );

  if (!ioInstance || !socketId) {
    return false;
  }

  ioInstance.to(socketId).emit(
    "receive-notification",
    payload
  );

  return true;
};

export const emitNotificationToUsers = (
  userIds = [],
  payload
) => {
  [...new Set(userIds.map(String))].forEach(
    (userId) => {
      emitNotificationToUser(userId, payload);
    }
  );
};

const initializeSocket = (server) => {
  const allowedOrigins = [
    process.env.CLIENT_URL,
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:4173",
    "http://127.0.0.1:4173",
  ].filter(Boolean);

  const io = new Server(server, {
    cors: {
      origin: allowedOrigins,
    },
  });

  ioInstance = io;

  io.on("connection", (socket) => {
    console.log("User connected");

    socket.on("disconnect", () => {
      console.log("User disconnected");
    });
  });

  notificationSocket(io);
};

export default initializeSocket;
