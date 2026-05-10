import prisma from "../config/db.js";
import { emitNotificationToUsers } from "../config/socket.js";
import {
  buildCompletedLessonIdSet,
  decorateLessonsWithProgress,
} from "../utils/courseProgress.js";
import { createHttpError } from "../utils/httpError.js";
import { sendResponse } from "../utils/response.js";

const getCompletedLessonIds = async (
  user,
  lessons
) => {
  if (
    user?.role !== "STUDENT" ||
    !lessons.length
  ) {
    return new Set();
  }

  const progress =
    await prisma.lessonProgress.findMany({
      where: {
        userId: user.id,
        lessonId: {
          in: lessons.map((lesson) => lesson.id),
        },
      },
      select: {
        lessonId: true,
      },
    });

  return buildCompletedLessonIdSet(progress);
};

const assertLessonManagementAccess = (
  course,
  user
) => {
  if (!course) {
    throw createHttpError(404, "Course not found");
  }

  if (
    user.role === "TEACHER" &&
    course.teacherId !== user.id
  ) {
    throw createHttpError(
      403,
      "You can only manage lessons for your own courses"
    );
  }
};

export const createLesson = async (
  req,
  res,
  next
) => {
  try {
    const { title, courseId } = req.body;

    const course = await prisma.course.findUnique({
      where: {
        id: Number(courseId),
      },
      select: {
        id: true,
        title: true,
        teacherId: true,
      },
    });

    assertLessonManagementAccess(
      course,
      req.user
    );

    const lesson = await prisma.lesson.create({
      data: {
        title,
        courseId: Number(courseId),
      },
    });

    const students = await prisma.user.findMany({
      where: {
        role: "STUDENT",
      },
      select: {
        id: true,
      },
    });

    emitNotificationToUsers(
      students.map((student) => student.id),
      {
        id: `lesson-${lesson.id}`,
        type: "activity",
        title: "New lesson published",
        message: `${lesson.title} was added to ${course.title}.`,
        timestamp: new Date().toISOString(),
        link: `/courses/${course.id}`,
      }
    );

    sendResponse({
      res,
      statusCode: 201,
      message: "Lesson created successfully",
      data: {
        ...lesson,
        completed: false,
      },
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

    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
    });

    if (!lesson) {
      throw createHttpError(404, "Lesson not found");
    }

    await prisma.lessonProgress.upsert({
      where: {
        userId_lessonId: {
          userId: req.user.id,
          lessonId,
        },
      },
      update: {
        completedAt: new Date(),
      },
      create: {
        userId: req.user.id,
        lessonId,
      },
    });

    sendResponse({
      res,
      message: "Lesson marked completed",
      data: {
        ...lesson,
        completed: true,
      },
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

    const completedLessonIds =
      await getCompletedLessonIds(
        req.user,
        lessons
      );

    sendResponse({
      res,
      message: "Lessons fetched successfully",
      data: decorateLessonsWithProgress(
        lessons,
        completedLessonIds
      ),
    });
  } catch (error) {
    next(error);
  }
};
