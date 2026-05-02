import {
  createRoom,
  getRoomByRoomId,
} from "./room.service.js";

export const createRoomController =
  async (req, res) => {

    try {

      const room = await createRoom(
        req.user._id
      );

      res.status(201).json(room);

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  };

export const joinRoomController =
  async (req, res) => {

    try {

      const { roomId } = req.body;

      const room =
        await getRoomByRoomId(roomId);

      if (!room) {
        return res.status(404).json({
          message: "Room not found",
        });
      }

      res.status(200).json({
        message: "Room joined",
        room,
      });

    } catch (error) {

      res.status(500).json({
        message: error.message,
      });

    }

  };