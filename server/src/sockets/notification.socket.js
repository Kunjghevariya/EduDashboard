import {
  emitNotificationToUser,
  registerUserSocket,
  unregisterUserSocket,
} from "../config/socket.js";

const notificationSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(
      `User connected: ${socket.id}`
    );

    socket.on("register-user", (userId) => {
      registerUserSocket(userId, socket.id);

      console.log(
        `User ${userId} registered`
      );
    });

    socket.on(
      "send-notification",
      ({ userId, message }) => {
        emitNotificationToUser(userId, {
          id: `manual-${Date.now()}`,
          type: "live",
          title: "Live update",
          message,
          timestamp: new Date().toISOString(),
        });
      }
    );

    socket.on("disconnect", () => {
      console.log(
        `User disconnected: ${socket.id}`
      );

      unregisterUserSocket(socket.id);
    });
  });
};

export default notificationSocket;
