import { sendResponse } from "../utils/response.js";

import prisma from "../config/db.js";

export const getAnalytics = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const attempts = await prisma.quizAttempt.findMany({
      where: {
        userId,
      },
      include: {
        quiz: {
          include: {
            course: true,
          },
        },
      },
      orderBy: {
        createdAt: "asc",
      },
    });

    const totalAttempts = attempts.length;

    const totalScore = attempts.reduce(
      (acc, curr) => acc + curr.score,
      0
    );

    const averageScore =
      totalAttempts > 0
        ? (totalScore / totalAttempts).toFixed(2)
        : 0;

    const performanceTrend = attempts.map((attempt) => ({
      date: attempt.createdAt,
      score: attempt.score,
      quiz: attempt.quiz.title,
    }));

    const subjectPerformance = {};

    attempts.forEach((attempt) => {
      const category = attempt.quiz.course.category;

      if (!subjectPerformance[category]) {
        subjectPerformance[category] = {
          total: 0,
          count: 0,
        };
      }

      subjectPerformance[category].total += attempt.score;
      subjectPerformance[category].count += 1;
    });

    const subjectAnalytics = Object.entries(
      subjectPerformance
    ).map(([subject, values]) => ({
      subject,
      average:
        values.total / values.count,
    }));

    sendResponse({
      res,
      message: "Analytics fetched successfully",
      data: {
        totalAttempts,
        averageScore,
        performanceTrend,
        subjectAnalytics,
      },
    });
  } catch (error) {
    next(error);
  }
};