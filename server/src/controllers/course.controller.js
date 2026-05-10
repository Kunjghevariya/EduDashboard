import prisma from "../config/db.js";

import { sendResponse } from "../utils/response.js";

export const createCourse = async (
  req,
  res,
  next
) => {
  try {
    const {
      title,
      description,
      thumbnail,
      category,
    } = req.body;

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail,
        category,
      },
    });

    sendResponse({
      res,
      statusCode: 201,
      message: "Course created successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const getCourses = async (
  req,
  res,
  next
) => {
  try {
    const courses = await prisma.course.findMany({
      include: {
        lessons: true,
        quizzes: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    sendResponse({
      res,
      message: "Courses fetched successfully",
      data: courses,
    });
  } catch (error) {
    next(error);
  }
};

export const getCourseById = async (
  req,
  res,
  next
) => {
  try {
    const courseId = Number(req.params.id);

    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
      },
      include: {
        lessons: true,
        quizzes: {
          include: {
            questions: true,
          },
        },
      },
    });

    if (!course) {
      return res.status(404).json({
        success: false,
        message: "Course not found",
      });
    }

    sendResponse({
      res,
      message: "Course fetched successfully",
      data: course,
    });
  } catch (error) {
    next(error);
  }
};

export const updateCourse = async (
  req,
  res,
  next
) => {
  try {
    const courseId = Number(req.params.id);

    const {
      title,
      description,
      thumbnail,
      category,
    } = req.body;

    const updatedCourse =
      await prisma.course.update({
        where: {
          id: courseId,
        },
        data: {
          title,
          description,
          thumbnail,
          category,
        },
      });

    sendResponse({
      res,
      message: "Course updated successfully",
      data: updatedCourse,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteCourse = async (
  req,
  res,
  next
) => {
  try {
    const courseId = Number(req.params.id);

    await prisma.course.delete({
      where: {
        id: courseId,
      },
    });

    sendResponse({
      res,
      message: "Course deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};