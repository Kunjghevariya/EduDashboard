import prisma from "../config/db.js";
import bcrypt from "bcryptjs";
import { sendResponse } from "../utils/response.js";

export const getProfile = async (
  req,
  res,
  next
) => {
  try {
    const userId = req.user.id;

    const user = await prisma.user.findUnique({
      where: {
        id: userId,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    sendResponse({
      res,
      message: "Profile fetched successfully",
      data: user,
    });
  } catch (error) {
    next(error);
  }
};

export const getAllUsers = async (
  req,
  res,
  next
) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    sendResponse({
      res,
      message: "Users fetched successfully",
      data: users,
    });
  } catch (error) {
    next(error);
  }
};

export const updateUserRole = async (
  req,
  res,
  next
) => {
  try {
    const userId = Number(req.params.id);

    const { role } = req.body;

    const updatedUser =
      await prisma.user.update({
        where: {
          id: userId,
        },
        data: {
          role,
        },
      });

    sendResponse({
      res,
      message: "User role updated",
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteUser = async (
  req,
  res,
  next
) => {
  try {
    const userId = Number(req.params.id);

    await prisma.user.delete({
      where: {
        id: userId,
      },
    });

    sendResponse({
      res,
      message: "User deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
export const createUserByAdmin = async (
  req,
  res,
  next
) => {
  try {
    const {
      name,
      email,
      password,
      role,
    } = req.body;

    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists",
      });
    }

    const hashedPassword =
      await bcrypt.hash(password, 10);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    });

    sendResponse({
      res,
      statusCode: 201,
      message: `${role} created successfully`,
      data: user,
    });
  } catch (error) {
    next(error);
  }
};