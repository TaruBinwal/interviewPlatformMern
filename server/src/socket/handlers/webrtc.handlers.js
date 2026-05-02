const registerWebRTCHandlers = (io, socket) => {

  socket.on("WEBRTC_OFFER", ({ roomId, offer }) => {

    socket.to(roomId).emit("WEBRTC_OFFER", {
      offer,
      senderId: socket.id,
    });

  });

  socket.on("WEBRTC_ANSWER", ({ roomId, answer }) => {

    socket.to(roomId).emit("WEBRTC_ANSWER", {
      answer,
      senderId: socket.id,
    });

  });

  socket.on("ICE_CANDIDATE", ({ roomId, candidate }) => {

    socket.to(roomId).emit("ICE_CANDIDATE", {
      candidate,
      senderId: socket.id,
    });

  });

};

export default registerWebRTCHandlers;