import prisma from "../config/db.js";
import bcrypt from "bcryptjs";
import { sendResponse } from "../utils/response.js";
import { sanitizeUser } from "../utils/serializeUser.js";
import { createHttpError } from "../utils/httpError.js";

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
    const search = req.query.search
      ?.toString()
      .trim();
    const role = req.query.role
      ?.toString()
      .trim();

    const users = await prisma.user.findMany({
      where: {
        ...(role
          ? {
              role,
            }
          : {}),
        ...(search
          ? {
              OR: [
                {
                  name: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
                {
                  email: {
                    contains: search,
                    mode: "insensitive",
                  },
                },
              ],
            }
          : {}),
      },
      include: {
        teachingCourses: {
          select: {
            id: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    sendResponse({
      res,
      message: "Users fetched successfully",
      data: users.map((user) => ({
        ...sanitizeUser(user),
        coursesCount:
          user.teachingCourses?.length || 0,
      })),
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
      data: sanitizeUser(updatedUser),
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

    if (
      role === "ADMIN" &&
      req.path === "/teachers"
    ) {
      throw createHttpError(
        400,
        "Teacher creation endpoint only allows TEACHER role"
      );
    }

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
        role:
          req.path === "/teachers"
            ? "TEACHER"
            : role,
      },
    });

    sendResponse({
      res,
      statusCode: 201,
      message: `${user.role} created successfully`,
      data: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};
