import prisma from "../config/db.js";

import { sendResponse } from "../utils/response.js";

import { calculateScore } from "../utils/calculateScore.js";

export const createQuiz = async (
  req,
  res,
  next
) => {
  try {
    const {
      title,
      duration,
      courseId,
      questions,
    } = req.body;

    const quiz = await prisma.quiz.create({
      data: {
        title,
        duration,
        courseId,

        questions: {
          create: questions,
        },
      },
      include: {
        questions: true,
      },
    });

    sendResponse({
      res,
      statusCode: 201,
      message: "Quiz created successfully",
      data: quiz,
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
    const quizzes = await prisma.quiz.findMany({
      include: {
        course: true,
        questions: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    sendResponse({
      res,
      message: "Quizzes fetched successfully",
      data: quizzes,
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
        course: true,
      },
    });

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
    }

    sendResponse({
      res,
      message: "Quiz fetched successfully",
      data: quiz,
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
      return res.status(404).json({
        success: false,
        message: "Quiz not found",
      });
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