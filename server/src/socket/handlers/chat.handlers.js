const registerChatHandlers = (
  io,
  socket
) => {

  socket.on(
    "CHAT_SEND",
    ({ roomId, message }) => {

      const chatMessage = {
        id: Date.now(),

        message,

        username:
          socket.user.username,

        userId:
          socket.user._id,

        timestamp: new Date(),
      };

      io.to(roomId).emit(
        "CHAT_RECEIVE",
        chatMessage
      );

    }
  );

};

export default registerChatHandlers;