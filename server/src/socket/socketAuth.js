import jwt from "jsonwebtoken";

import User from "../modules/auth/auth.model.js";

const socketAuth = async (
  socket,
  next
) => {

  try {

    const token =
      socket.handshake.auth.token;
  console.log("HANDSHAKE AUTH:", socket.handshake.auth);
    if (!token) {
      return next(
        new Error("Unauthorized")
      );
    }

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET
    );
     console.log(decoded);
    const user = await User.findById(
      decoded.userId
    ).select("-password");

    if (!user) {
      return next(
        new Error("User not found")
      );
    }

    socket.user = user;

    next();

  } catch (error) {
   console.log(
      "SOCKET AUTH ERROR:",
      error.message
    );
    next(new Error("Invalid token"));

  }

};

export default socketAuth;