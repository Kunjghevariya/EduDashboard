import prisma from "../config/db.js";
import { emitNotificationToUsers } from "../config/socket.js";
import {
  buildCompletedLessonIdSet,
  decorateCourseWithProgress,
} from "../utils/courseProgress.js";
import { createHttpError } from "../utils/httpError.js";
import { sendResponse } from "../utils/response.js";

const getStudentCompletedLessonIds = async (
  user,
  lessons = []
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

const resolveTeacherId = async (
  user,
  teacherId
) => {
  if (user.role === "TEACHER") {
    return user.id;
  }

  if (teacherId == null) {
    return null;
  }

  const teacher = await prisma.user.findUnique({
    where: {
      id: Number(teacherId),
    },
    select: {
      id: true,
      role: true,
    },
  });

  if (!teacher || teacher.role !== "TEACHER") {
    throw createHttpError(
      400,
      "Assigned teacher was not found"
    );
  }

  return teacher.id;
};

const assertCourseManagementAccess = (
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
      "You can only manage your own courses"
    );
  }
};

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
      teacherId,
    } = req.body;

    const assignedTeacherId =
      await resolveTeacherId(
        req.user,
        teacherId
      );

    const course = await prisma.course.create({
      data: {
        title,
        description,
        thumbnail,
        category,
        teacherId: assignedTeacherId,
      },
      include: {
        teacher: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        lessons: true,
        quizzes: true,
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
        id: `course-${course.id}`,
        type: "activity",
        title: "New course added",
        message: `${course.title} is now available in ${course.category}.`,
        timestamp: new Date().toISOString(),
        link: `/courses/${course.id}`,
      }
    );

    sendResponse({
      res,
      statusCode: 201,
      message: "Course created successfully",
      data: decorateCourseWithProgress(course),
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
    const search = req.query.search
      ?.toString()
      .trim();
    const category = req.query.category
      ?.toString()
      .trim();
    const teacherId = req.query.teacherId
      ? Number(req.query.teacherId)
      : null;

    const where = {
      ...(category
        ? {
            category: {
              contains: category,
              mode: "insensitive",
            },
          }
        : {}),
      ...(teacherId
        ? {
            teacherId,
          }
        : {}),
      ...(search
        ? {
            OR: [
              {
                title: {
                  contains: search,
                  mode: "insensitive",
                },
              },
              {
                category: {
                  contains: search,
                  mode: "insensitive",
                },
              },
            ],
          }
        : {}),
    };

    const courses = await prisma.course.findMany({
      where,
      include: {
        teacher: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        lessons: true,
        quizzes: {
          include: {
            questions: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    const completedLessonIds =
      await getStudentCompletedLessonIds(
        req.user,
        courses.flatMap((course) => course.lessons)
      );

    sendResponse({
      res,
      message: "Courses fetched successfully",
      data: courses.map((course) =>
        decorateCourseWithProgress(
          course,
          completedLessonIds
        )
      ),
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
        teacher: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
          },
        },
        lessons: true,
        quizzes: {
          include: {
            questions: true,
          },
        },
      },
    });

    if (!course) {
      throw createHttpError(404, "Course not found");
    }

    const completedLessonIds =
      await getStudentCompletedLessonIds(
        req.user,
        course.lessons
      );

    sendResponse({
      res,
      message: "Course fetched successfully",
      data: decorateCourseWithProgress(
        course,
        completedLessonIds
      ),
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
    const existingCourse =
      await prisma.course.findUnique({
        where: {
          id: courseId,
        },
      });

    assertCourseManagementAccess(
      existingCourse,
      req.user
    );

    const assignedTeacherId =
      req.body.teacherId !== undefined
        ? await resolveTeacherId(
            req.user,
            req.body.teacherId
          )
        : existingCourse.teacherId;

    const updatedCourse =
      await prisma.course.update({
        where: {
          id: courseId,
        },
        data: {
          ...req.body,
          teacherId: assignedTeacherId,
        },
        include: {
          teacher: {
            select: {
              id: true,
              name: true,
              email: true,
              role: true,
            },
          },
          lessons: true,
          quizzes: {
            include: {
              questions: true,
            },
          },
        },
      });

    sendResponse({
      res,
      message: "Course updated successfully",
      data: decorateCourseWithProgress(
        updatedCourse
      ),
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
