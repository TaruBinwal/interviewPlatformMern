import express from "express";

import authMiddleware from "../../middlewares/auth.middleware.js";

import {
  createRoomController,
  joinRoomController,
} from "./room.controller.js";

const router = express.Router();

router.post(
  "/create",
  authMiddleware,
  createRoomController
);

router.post(
  "/join",
  authMiddleware,
  joinRoomController
);

export default router;