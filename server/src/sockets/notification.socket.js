const connectedUsers = new Map();

const notificationSocket = (io) => {
  io.on("connection", (socket) => {
    console.log(
      `User connected: ${socket.id}`
    );

    socket.on("register-user", (userId) => {
      connectedUsers.set(userId, socket.id);

      console.log(
        `User ${userId} registered`
      );
    });

    socket.on(
      "send-notification",
      ({ userId, message }) => {
        const receiverSocketId =
          connectedUsers.get(userId);

        if (receiverSocketId) {
          io.to(receiverSocketId).emit(
            "receive-notification",
            {
              message,
            }
          );
        }
      }
    );

    socket.on("disconnect", () => {
      console.log(
        `User disconnected: ${socket.id}`
      );

      for (const [
        userId,
        socketId,
      ] of connectedUsers.entries()) {
        if (socketId === socket.id) {
          connectedUsers.delete(userId);
          break;
        }
      }
    });
  });
};

export default notificationSocket;