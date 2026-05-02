import bcrypt from "bcryptjs";

import User from "./auth.model.js";

import { generateToken } from "../../utils/jwt.js";


export const registerUser = async ({
  username,
  email,
  password,
}) => {

  const existingUser = await User.findOne({ email });
 

  if (existingUser) {
     const error =
    new Error("User already exists");

      error.statusCode = 400;

       throw error;
  }
    
 
  const hashedPassword = await bcrypt.hash(password, 10);
   
  const user = await User.create({
    username,
    email,
    password: hashedPassword,
  });

  const token = generateToken(user._id);

  return {
    user,
    token,
  };
};



export const loginUser = async ({
  email,
  password,
}) => {

  const user = await User.findOne({ email });

  if (!user) {
     const error =
    new Error("Invalid credentials");
      error.statusCode = 400;
     throw error;

  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    const error =
    new Error("Invalid credentials");
      error.statusCode = 400;
     throw error;
  }

  const token = generateToken(user._id);

  return {
    user,
    token,
  };
};