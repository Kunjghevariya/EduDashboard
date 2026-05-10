import prisma from "../config/db.js";
import { emitNotificationToUsers } from "../config/socket.js";
import { createHttpError } from "../utils/httpError.js";
import { sendResponse } from "../utils/response.js";
import { calculateScore } from "../utils/calculateScore.js";

const buildQuizResponse = (quiz) => ({
  ...quiz,
  questionsCount: quiz.questions?.length || 0,
});

const getDateRangeStart = (dateRange) => {
  if (!dateRange) {
    return null;
  }

  const now = new Date();

  if (dateRange === "TODAY") {
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate()
    );
  }

  if (dateRange === "LAST_7_DAYS") {
    const start = new Date(now);
    start.setDate(now.getDate() - 7);
    return start;
  }

  if (dateRange === "THIS_MONTH") {
    return new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );
  }

  return null;
};

const assertQuizManagementAccess = (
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
      "You can only create quizzes for your own courses"
    );
  }
};

export const createQuiz = async (
  req,
  res,
  next
) => {
  try {
    const {
      title,
      duration,
      difficulty,
      courseId,
      questions,
    } = req.body;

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

    assertQuizManagementAccess(
      course,
      req.user
    );

    questions.forEach((question, index) => {
      const options = [
        question.optionA,
        question.optionB,
        question.optionC,
        question.optionD,
      ];

      if (
        !options.includes(question.correctAnswer)
      ) {
        throw createHttpError(
          400,
          `Correct answer for question ${index + 1} must match one of the provided options`
        );
      }
    });

    const quiz = await prisma.quiz.create({
      data: {
        title,
        duration,
        difficulty,
        courseId: Number(courseId),
        questions: {
          create: questions,
        },
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            category: true,
          },
        },
        questions: true,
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
        id: `quiz-${quiz.id}`,
        type: "quiz",
        title: "New quiz available",
        message: `${quiz.title} is now live in ${course.title}.`,
        timestamp: new Date().toISOString(),
        link: `/quizzes/${quiz.id}`,
        courseId: course.id,
        quizId: quiz.id,
      }
    );

    sendResponse({
      res,
      statusCode: 201,
      message: "Quiz created successfully",
      data: buildQuizResponse(quiz),
    });
  } catch (error) {
    next(error);
  }
};

export const getQuizzes = async (
  req,
  res,
  next
) => {
  try {
    const search = req.query.search
      ?.toString()
      .trim();
    const difficulty = req.query.difficulty
      ?.toString()
      .trim();
    const courseId = req.query.courseId
      ? Number(req.query.courseId)
      : null;
    const dateRange = req.query.dateRange
      ?.toString()
      .trim();
    const startDate =
      getDateRangeStart(dateRange);

    const quizzes = await prisma.quiz.findMany({
      where: {
        ...(difficulty &&
        difficulty !== "ALL"
          ? {
              difficulty,
            }
          : {}),
        ...(courseId
          ? {
              courseId,
            }
          : {}),
        ...(startDate
          ? {
              createdAt: {
                gte: startDate,
              },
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
                  course: {
                    is: {
                      title: {
                        contains: search,
                        mode: "insensitive",
                      },
                    },
                  },
                },
              ],
            }
          : {}),
      },
      include: {
        course: {
          include: {
            teacher: {
              select: {
                id: true,
                name: true,
                role: true,
              },
            },
          },
        },
        questions: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    sendResponse({
      res,
      message: "Quizzes fetched successfully",
      data: quizzes.map(buildQuizResponse),
    });
  } catch (error) {
    next(error);
  }
};

export const getQuizById = async (
  req,
  res,
  next
) => {
  try {
    const quizId = Number(req.params.id);

    const quiz = await prisma.quiz.findUnique({
      where: {
        id: quizId,
      },
      include: {
        questions: true,
        course: {
          include: {
            teacher: {
              select: {
                id: true,
                name: true,
                role: true,
              },
            },
          },
        },
      },
    });

    if (!quiz) {
      throw createHttpError(404, "Quiz not found");
    }

    sendResponse({
      res,
      message: "Quiz fetched successfully",
      data: buildQuizResponse(quiz),
    });
  } catch (error) {
    next(error);
  }
};

export const submitQuiz = async (
  req,
  res,
  next
) => {
  try {
    const quizId = Number(req.params.id);
    const userId = req.user.id;
    const { answers } = req.body;

    const quiz = await prisma.quiz.findUnique({
      where: {
        id: quizId,
      },
      include: {
        questions: true,
      },
    });

    if (!quiz) {
      throw createHttpError(404, "Quiz not found");
    }

    const score = calculateScore(
      quiz.questions,
      answers
    );

    const attempt =
      await prisma.quizAttempt.create({
        data: {
          userId,
          quizId,
          score,
        },
      });

    sendResponse({
      res,
      message: "Quiz submitted successfully",
      data: {
        score,
        totalQuestions:
          quiz.questions.length,
        attempt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const deleteQuiz = async (
  req,
  res,
  next
) => {
  try {
    const quizId = Number(req.params.id);

    await prisma.quiz.delete({
      where: {
        id: quizId,
      },
    });

    sendResponse({
      res,
      message: "Quiz deleted successfully",
    });
  } catch (error) {
    next(error);
  }
};
