import prisma from "../config/db.js";

import { sendResponse } from "../utils/response.js";

export const createLesson = async (
  req,
  res,
  next
) => {
  try {
    const { title, courseId } = req.body;

    const lesson = await prisma.lesson.create({
      data: {
        title,
        courseId,
      },
    });

    sendResponse({
      res,
      statusCode: 201,
      message: "Lesson created successfully",
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

export const markLessonCompleted = async (
  req,
  res,
  next
) => {
  try {
    const lessonId = Number(req.params.id);

    const lesson = await prisma.lesson.update({
      where: {
        id: lessonId,
      },
      data: {
        completed: true,
      },
    });

    sendResponse({
      res,
      message: "Lesson marked completed",
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

export const getLessonsByCourse = async (
  req,
  res,
  next
) => {
  try {
    const courseId = Number(req.params.courseId);

    const lessons = await prisma.lesson.findMany({
      where: {
        courseId,
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    sendResponse({
      res,
      message: "Lessons fetched successfully",
      data: lessons,
    });
  } catch (error) {
    next(error);
  }
};