import prisma from "../config/db.js";

import { calculateScore } from "../utils/calculateScore.js";

export const createQuizService = async (
  payload
) => {
  const {
    title,
    duration,
    courseId,
    questions,
  } = payload;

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

  return quiz;
};

export const getQuizzesService =
  async () => {
    const quizzes =
      await prisma.quiz.findMany({
        include: {
          course: true,
          questions: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      });

    return quizzes;
  };

export const getQuizByIdService =
  async (quizId) => {
    const quiz =
      await prisma.quiz.findUnique({
        where: {
          id: quizId,
        },
        include: {
          course: true,
          questions: true,
        },
      });

    if (!quiz) {
      throw new Error("Quiz not found");
    }

    return quiz;
  };

export const submitQuizService =
  async ({
    quizId,
    userId,
    answers,
  }) => {
    const quiz =
      await prisma.quiz.findUnique({
        where: {
          id: quizId,
        },
        include: {
          questions: true,
        },
      });

    if (!quiz) {
      throw new Error("Quiz not found");
    }

    const score = calculateScore(
      quiz.questions,
      answers
    );

    const attempt =
      await prisma.quizAttempt.create({
        data: {
          quizId,
          userId,
          score,
        },
      });

    return {
      score,
      totalQuestions:
        quiz.questions.length,
      attempt,
    };
  };

export const deleteQuizService =
  async (quizId) => {
    await prisma.quiz.delete({
      where: {
        id: quizId,
      },
    });

    return true;
  };