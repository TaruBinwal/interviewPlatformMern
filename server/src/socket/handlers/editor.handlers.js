import activeRooms from "../state/activeRooms.js";

const registerEditorHandlers = (io, socket) => {

  socket.on("CODE_CHANGE", ({ roomId, code }) => {

    if (!activeRooms[roomId]) return;

    activeRooms[roomId].code = code;

    socket.to(roomId).emit("CODE_UPDATED", {
      code,
    });

  });


  socket.on("REQUEST_CODE_SYNC", ({ roomId }) => {

    if (!activeRooms[roomId]) return;

    socket.emit("CODE_SYNC", {
      code: activeRooms[roomId].code,
    });

  });

};

export default registerEditorHandlers;