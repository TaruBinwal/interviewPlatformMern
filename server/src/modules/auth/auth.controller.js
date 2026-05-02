import asyncHandler from "../../utils/asyncHandler.js";

import {
  registerUser,
  loginUser,
} from "./auth.service.js";

export const register =
  asyncHandler(async (req, res) => {

    const result =
      await registerUser(req.body);

    res.status(201).json(result);

  });

export const login =
  asyncHandler(async (req, res) => {

    const result =
      await loginUser(req.body);

    res.status(200).json(result);

  });