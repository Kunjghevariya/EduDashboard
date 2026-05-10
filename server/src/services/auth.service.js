import bcrypt from "bcryptjs";

import prisma from "../config/db.js";
import { generateToken } from "../utils/jwt.js";
import { sanitizeUser } from "../utils/serializeUser.js";

export const registerUser = async (body) => {
  const { name, email, password } = body;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
    },
  });

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    user: sanitizeUser(user),
    token,
  };
};
