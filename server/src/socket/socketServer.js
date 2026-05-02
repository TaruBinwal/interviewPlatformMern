import { Server } from "socket.io";
import socketAuth from "./socketAuth.js";
import registerRoomHandlers from "./handlers/room.handlers.js";
import registerChatHandlers from "./handlers/chat.handlers.js";
import registerEditorHandlers from "./handlers/editor.handlers.js";
import registerWebRTCHandlers from "./handlers/webrtc.handlers.js";
import cleanupDisconnectedSocket from "../utils/cleanupDisconnectedSocket.js";
const initializeSocket = (server) => {

  const io = new Server(server, {
    cors: {
      origin: "*",
    },
  });
  io.use(socketAuth);
  io.on("connection", (socket) => {

    console.log(`User connected: ${socket.id}`);

    registerRoomHandlers(io, socket);

    registerChatHandlers(io, socket);

    registerEditorHandlers(io, socket);
    
    registerWebRTCHandlers(io, socket);

    socket.on("disconnect", () => {
        cleanupDisconnectedSocket(
        io,
        socket
      );
       console.log(
        `User disconnected: ${socket.user.username}`
      );
      console.log(`User disconnected id: ${socket.id}`);
    });

  });

  return io;

};

export default initializeSocket;