import prisma from "../config/db.js";

import bcrypt from "bcryptjs";

import { registerUser } from "../services/auth.service.js";

import { sendResponse } from "../utils/response.js";
import { generateToken } from "../utils/jwt.js";
import { sanitizeUser } from "../utils/serializeUser.js";

export const register = async (
  req,
  res,
  next
) => {
  try {
    const data = await registerUser({
      ...req.body,
      role: "STUDENT",
    });

    sendResponse({
      res,
      statusCode: 201,
      message: "Student registered successfully",
      data,
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      throw new Error("Invalid credentials");
    }

    const isPasswordCorrect = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordCorrect) {
      throw new Error("Invalid credentials");
    }

    const token = generateToken({
      id: user.id,
      role: user.role,
    });

    sendResponse({
      res,
      message: "Login successful",
      data: {
        token,
        user: sanitizeUser(user),
      },
    });
  } catch (error) {
    next(error);
  }
};
