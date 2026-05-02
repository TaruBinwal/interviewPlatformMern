import Room from "./room.model.js";

import generateRoomId from "../../utils/generateRoomId.js";

export const createRoom = async (
  userId
) => {

  const roomId = generateRoomId();

  const room = await Room.create({
    roomId,
    createdBy: userId,
  });

  return room;

};

export const getRoomByRoomId =
  async (roomId) => {

    const room = await Room.findOne({
      roomId,
    });

    return room;

  };