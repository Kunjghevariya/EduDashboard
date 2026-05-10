import prisma from "../config/db.js";

export const getAnalyticsData = async (userId) => {
  const attempts = await prisma.quizAttempt.findMany({
    where: {
      userId,
    },
    include: {
      quiz: true,
    },
  });

  const totalAttempts = attempts.length;

  const averageScore =
    attempts.reduce((acc, item) => acc + item.score, 0) /
    (totalAttempts || 1);

  return {
    totalAttempts,
    averageScore,
    attempts,
  };
};