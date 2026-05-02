import activeRooms from "../state/activeRooms.js";

import Room from "../../modules/rooms/room.model.js";

const registerRoomHandlers = (
  io,
  socket
) => {

  socket.on(
    "ROOM_JOIN",
    async ({ roomId }) => {

      const existingRoom =
        await Room.findOne({
          roomId,
        });

      if (!existingRoom) {

        socket.emit(
          "ROOM_ERROR",
          {
            message:
              "Room does not exist",
          }
        );

        return;

      }

      if (!activeRooms[roomId]) {

        activeRooms[roomId] = {
          participants: [],
          code: "",
        };

      }

      const alreadyJoined =
        activeRooms[
          roomId
        ].participants.some(
          (participant) =>
            participant.socketId ===
            socket.id
        );

      if (alreadyJoined)
        return;

      socket.join(roomId);

      socket.emit(
        "CODE_SYNC",
        {
          code:
            activeRooms[roomId]
              .code,
        }
      );

      const participant = {

        socketId:
          socket.id,

        userId:
          socket.user._id,

        username:
          socket.user.username,

      };

      activeRooms[
        roomId
      ].participants.push(
        participant
      );

      io.to(roomId).emit(
        "ROOM_PARTICIPANTS",
        {
          participants:
            activeRooms[
              roomId
            ].participants,
        }
      );

      socket.to(roomId).emit(
        "USER_JOINED",
        participant
      );

      socket.emit(
        "ROOM_JOINED",
        {
          roomId,
        }
      );

      console.log(
        `${socket.user.username} joined ${roomId}`
      );

    }
  );

  socket.on(
    "ROOM_LEAVE",
    ({ roomId }) => {

      socket.leave(roomId);

      if (
        activeRooms[roomId]
      ) {

        activeRooms[
          roomId
        ].participants =
          activeRooms[
            roomId
          ].participants.filter(
            (participant) =>
              participant.socketId !==
              socket.id
          );

        io.to(roomId).emit(
          "ROOM_PARTICIPANTS",
          {
            participants:
              activeRooms[
                roomId
              ].participants,
          }
        );

        if (
          activeRooms[
            roomId
          ].participants
            .length === 0
        ) {

          delete activeRooms[
            roomId
          ];

        }

      }

    }
  );

};

export default registerRoomHandlers;