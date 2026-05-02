import activeRooms from "../socket/state/activeRooms.js";

const cleanupDisconnectedSocket = (
  io,
  socket
) => {
  Object.keys(activeRooms).forEach(
    (roomId) => {
      const room =
        activeRooms[roomId];

      const participantExists =
        room.participants.some(
          (participant) =>
            participant.socketId ===
            socket.id
        );

      if (!participantExists) return;

      room.participants =
        room.participants.filter(
          (participant) =>
            participant.socketId !==
            socket.id
        );

      io.to(roomId).emit(
        "ROOM_PARTICIPANTS",
        {
          participants:
            room.participants,
        }
      );

      socket.to(roomId).emit(
        "USER_LEFT",
        {
          socketId: socket.id,

          username:
            socket.user.username,
        }
      );

      console.log(
        `${socket.user.username} removed from ${roomId}`
      );

      if (
        room.participants.length === 0
      ) {

        delete activeRooms[roomId];

        console.log(
          `Room deleted: ${roomId}`
        );

      }

    }
  );

};

export default cleanupDisconnectedSocket;