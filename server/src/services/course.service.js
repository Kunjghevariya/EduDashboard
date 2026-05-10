import prisma from "../config/db.js";

export const createCourseService = async (
  payload
) => {
  const {
    title,
    description,
    thumbnail,
    category,
  } = payload;

  const course = await prisma.course.create({
    data: {
      title,
      description,
      thumbnail,
      category,
    },
  });

  return course;
};

export const getCoursesService = async () => {
  const courses = await prisma.course.findMany({
    include: {
      lessons: true,
      quizzes: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return courses;
};

export const getCourseByIdService = async (
  courseId
) => {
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
    throw new Error("Course not found");
  }

  return course;
};

export const updateCourseService = async (
  courseId,
  payload
) => {
  const updatedCourse =
    await prisma.course.update({
      where: {
        id: courseId,
      },
      data: payload,
    });

  return updatedCourse;
};

export const deleteCourseService = async (
  courseId
) => {
  await prisma.course.delete({
    where: {
      id: courseId,
    },
  });

  return true;
};