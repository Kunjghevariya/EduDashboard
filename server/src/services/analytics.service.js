import prisma from "../config/db.js";
import { sanitizeUser } from "../utils/serializeUser.js";
import {
  buildCompletedLessonIdSet,
  decorateCourseWithProgress,
} from "../utils/courseProgress.js";

const roundToWhole = (value) =>
  Math.round(Number(value || 0));

const toDateKey = (value) =>
  new Date(value).toISOString().slice(0, 10);

const buildSubjectAnalytics = (attempts) => {
  const subjectPerformance = {};

  attempts.forEach((attempt) => {
    const category =
      attempt.quiz.course.category || "General";

    if (!subjectPerformance[category]) {
      subjectPerformance[category] = {
        total: 0,
        count: 0,
      };
    }

    subjectPerformance[category].total += attempt.score;
    subjectPerformance[category].count += 1;
  });

  return Object.entries(subjectPerformance)
    .map(([subject, values]) => ({
      subject,
      average: roundToWhole(
        values.total / values.count
      ),
    }))
    .sort(
      (left, right) => right.average - left.average
    );
};

const buildPerformanceTrend = (attempts) =>
  attempts.map((attempt) => ({
    date: attempt.createdAt,
    score: attempt.score,
    quiz: attempt.quiz.title,
    course: attempt.quiz.course.title,
  }));

const buildLeaderboard = (users) =>
  users
    .map((user) => {
      const totalAttempts = user.quizAttempts.length;
      const averageScore = totalAttempts
        ? roundToWhole(
            user.quizAttempts.reduce(
              (sum, attempt) => sum + attempt.score,
              0
            ) / totalAttempts
          )
        : 0;

      return {
        id: user.id,
        name: user.name,
        role: user.role,
        totalAttempts,
        averageScore,
        bestScore: totalAttempts
          ? Math.max(
              ...user.quizAttempts.map(
                (attempt) => attempt.score
              )
            )
          : 0,
        joinedAt: user.createdAt,
      };
    })
    .filter((user) => user.totalAttempts > 0)
    .sort((left, right) => {
      if (
        right.averageScore !== left.averageScore
      ) {
        return (
          right.averageScore - left.averageScore
        );
      }

      return right.totalAttempts - left.totalAttempts;
    });

const buildInsights = (subjectAnalytics) => {
  if (!subjectAnalytics.length) {
    return {
      strongestSubject: null,
      weakestSubject: null,
    };
  }

  return {
    strongestSubject: subjectAnalytics[0],
    weakestSubject:
      subjectAnalytics[
        subjectAnalytics.length - 1
      ],
  };
};

const buildCurrentStreak = (attempts) => {
  if (!attempts.length) {
    return 0;
  }

  const uniqueDays = [
    ...new Set(
      attempts.map((attempt) =>
        toDateKey(attempt.createdAt)
      )
    ),
  ].sort((left, right) =>
    right.localeCompare(left)
  );

  let streak = 1;

  for (
    let index = 1;
    index < uniqueDays.length;
    index += 1
  ) {
    const previous = new Date(uniqueDays[index - 1]);
    const current = new Date(uniqueDays[index]);
    const difference =
      (previous - current) /
      (1000 * 60 * 60 * 24);

    if (difference === 1) {
      streak += 1;
      continue;
    }

    break;
  }

  return streak;
};

const buildHeatmap = (attempts, days = 28) => {
  const activityMap = attempts.reduce(
    (accumulator, attempt) => {
      const key = toDateKey(attempt.createdAt);

      accumulator[key] =
        (accumulator[key] || 0) + 1;

      return accumulator;
    },
    {}
  );

  const result = [];
  const today = new Date();

  for (
    let offset = days - 1;
    offset >= 0;
    offset -= 1
  ) {
    const currentDay = new Date(today);
    currentDay.setDate(today.getDate() - offset);
    const key = toDateKey(currentDay);
    const value = activityMap[key] || 0;

    result.push({
      date: key,
      value,
      intensity:
        value >= 3
          ? 4
          : value >= 2
            ? 3
            : value === 1
              ? 2
              : 0,
    });
  }

  return result;
};

const buildAchievements = ({
  completionRate,
  totalAttempts,
  currentStreak,
  averageScore,
  strongestSubject,
}) => {
  const achievements = [];

  if (currentStreak >= 3) {
    achievements.push({
      id: "streak-builder",
      title: "Streak Builder",
      description: `${currentStreak}-day active learning streak`,
      tone: "primary",
    });
  }

  if (averageScore >= 85) {
    achievements.push({
      id: "high-performer",
      title: "High Performer",
      description:
        "Maintained an average quiz score above 85%",
      tone: "success",
    });
  }

  if (completionRate >= 60) {
    achievements.push({
      id: "momentum",
      title: "Momentum",
      description: "Crossed 60% lesson completion",
      tone: "accent",
    });
  }

  if (totalAttempts >= 5) {
    achievements.push({
      id: "quiz-committed",
      title: "Quiz Committed",
      description:
        "Completed 5 or more quiz attempts",
      tone: "warning",
    });
  }

  if (strongestSubject) {
    achievements.push({
      id: "subject-specialist",
      title: "Subject Specialist",
      description: `Top category: ${strongestSubject.subject}`,
      tone: "primary",
    });
  }

  return achievements.slice(0, 4);
};

const buildNotifications = ({
  upcomingQuizzes,
  recentActivity,
  strongestSubject,
  weakestSubject,
  completionRate,
  management,
  role,
}) => {
  const notifications = [];

  if (
    role === "TEACHER" &&
    management?.coursePortfolio?.[0]
  ) {
    notifications.push({
      id: "teacher-workspace",
      type: "activity",
      title: "Teacher workspace ready",
      message: `You are managing ${management.managedCourses} course${management.managedCourses === 1 ? "" : "s"} and can publish quizzes with live student alerts.`,
      timestamp: new Date().toISOString(),
      unread: true,
    });
  }

  if (
    role === "ADMIN" &&
    management?.recentTeachers?.length
  ) {
    notifications.push({
      id: "admin-roster",
      type: "activity",
      title: "Admin control center active",
      message: `${management.totalTeachers} teachers and ${management.totalStudents} students are currently in the platform roster.`,
      timestamp: new Date().toISOString(),
      unread: true,
    });
  }

  if (upcomingQuizzes[0]) {
    notifications.push({
      id: `quiz-${upcomingQuizzes[0].id}`,
      type: "quiz",
      title: "Quiz ready to attempt",
      message: `${upcomingQuizzes[0].title} is waiting in ${upcomingQuizzes[0].courseTitle}.`,
      timestamp:
        upcomingQuizzes[0].createdAt ||
        new Date().toISOString(),
      unread: true,
      link: `/quizzes/${upcomingQuizzes[0].id}`,
    });
  }

  if (weakestSubject) {
    notifications.push({
      id: `subject-${weakestSubject.subject}`,
      type: "insight",
      title: "Focus recommendation",
      message: `Your lowest scoring category is ${weakestSubject.subject}. Review that track next.`,
      timestamp: new Date().toISOString(),
      unread: true,
    });
  }

  if (completionRate >= 50) {
    notifications.push({
      id: "milestone-halfway",
      type: "achievement",
      title: "Progress milestone unlocked",
      message: `You have completed ${completionRate}% of all lessons.`,
      timestamp: new Date().toISOString(),
      unread: false,
    });
  }

  if (recentActivity[0]) {
    notifications.push({
      id: `activity-${recentActivity[0].id}`,
      type: "activity",
      title: "Latest activity recorded",
      message: `${recentActivity[0].title} in ${recentActivity[0].subtitle}.`,
      timestamp: recentActivity[0].createdAt,
      unread: false,
    });
  }

  if (strongestSubject) {
    notifications.push({
      id: `strength-${strongestSubject.subject}`,
      type: "achievement",
      title: "Strongest category",
      message: `You are performing best in ${strongestSubject.subject} right now.`,
      timestamp: new Date().toISOString(),
      unread: false,
    });
  }

  return notifications.slice(0, 8);
};

const buildSummary = ({
  courses,
  attempts,
  quizzes,
  subjectAnalytics,
  completedLessonIds,
}) => {
  const totalAttempts = attempts.length;
  const totalCourses = courses.length;
  const totalLessons = courses.reduce(
    (sum, course) => sum + course.lessons.length,
    0
  );
  const completedLessons = courses.reduce(
    (sum, course) =>
      sum +
      course.lessons.filter((lesson) =>
        completedLessonIds.has(lesson.id)
      ).length,
    0
  );
  const totalQuizzes = quizzes.length;
  const averageScore = totalAttempts
    ? roundToWhole(
        attempts.reduce(
          (sum, attempt) => sum + attempt.score,
          0
        ) / totalAttempts
      )
    : 0;
  const completionRate = totalLessons
    ? roundToWhole(
        (completedLessons / totalLessons) * 100
      )
    : 0;
  const currentStreak =
    buildCurrentStreak(attempts);
  const insights =
    buildInsights(subjectAnalytics);

  return {
    totalAttempts,
    totalCourses,
    totalLessons,
    completedLessons,
    totalQuizzes,
    averageScore,
    completionRate,
    currentStreak,
    learningHours: Number(
      (
        completedLessons * 0.75 +
        totalAttempts * 0.35
      ).toFixed(1)
    ),
    strongestSubject:
      insights.strongestSubject,
    weakestSubject: insights.weakestSubject,
  };
};

const buildManagementSnapshot = ({
  user,
  users,
  courses,
  quizzes,
  attempts,
}) => {
  if (user.role === "ADMIN") {
    const teachers = users.filter(
      (candidate) => candidate.role === "TEACHER"
    );
    const students = users.filter(
      (candidate) => candidate.role === "STUDENT"
    );

    return {
      role: "ADMIN",
      totalTeachers: teachers.length,
      totalStudents: students.length,
      totalCourses: courses.length,
      totalQuizzes: quizzes.length,
      activeAttempts: attempts.length,
      recentTeachers: teachers
        .slice(0, 5)
        .map((teacher) => sanitizeUser(teacher)),
      coursePortfolio: courses
        .slice(0, 5)
        .map((course) => ({
          id: course.id,
          title: course.title,
          category: course.category,
          teacherName:
            course.teacher?.name ||
            "Unassigned",
          lessonsCount: course.lessons.length,
          quizzesCount: course.quizzes.length,
        })),
    };
  }

  if (user.role === "TEACHER") {
    const managedCourses = courses.filter(
      (course) => course.teacherId === user.id
    );
    const managedCourseIds = new Set(
      managedCourses.map((course) => course.id)
    );
    const managedQuizzes = quizzes.filter((quiz) =>
      managedCourseIds.has(quiz.courseId)
    );
    const managedAttempts = attempts.filter((attempt) =>
      managedCourseIds.has(attempt.quiz.courseId)
    );

    return {
      role: "TEACHER",
      managedCourses: managedCourses.length,
      publishedLessons: managedCourses.reduce(
        (sum, course) => sum + course.lessons.length,
        0
      ),
      publishedQuizzes: managedQuizzes.length,
      learnerAttempts: managedAttempts.length,
      averageScore: managedAttempts.length
        ? roundToWhole(
            managedAttempts.reduce(
              (sum, attempt) =>
                sum + attempt.score,
              0
            ) / managedAttempts.length
          )
        : 0,
      coursePortfolio: managedCourses
        .slice(0, 5)
        .map((course) => ({
          id: course.id,
          title: course.title,
          category: course.category,
          lessonsCount: course.lessons.length,
          quizzesCount: course.quizzes.length,
        })),
    };
  }

  return null;
};

const getAttemptWhere = (user) =>
  user.role === "STUDENT"
    ? {
        userId: user.id,
      }
    : {};

const getOverviewData = async (userId) => {
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
  });

  const [courses, attempts, quizzes, leaderboardUsers] =
    await Promise.all([
      prisma.course.findMany({
        include: {
          teacher: true,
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
      }),
      prisma.quizAttempt.findMany({
        where: getAttemptWhere(user),
        include: {
          quiz: {
            include: {
              course: {
                include: {
                  teacher: true,
                },
              },
            },
          },
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.quiz.findMany({
        include: {
          course: {
            include: {
              teacher: true,
            },
          },
          questions: true,
        },
        orderBy: {
          createdAt: "desc",
        },
      }),
      prisma.user.findMany({
        where: {
          role: "STUDENT",
        },
        include: {
          quizAttempts: true,
        },
      }),
    ]);

  const [
    users,
    lessonProgressRows,
  ] = await Promise.all([
    user.role === "STUDENT"
      ? Promise.resolve([])
      : prisma.user.findMany({
          orderBy: {
            createdAt: "desc",
          },
        }),
    user.role === "STUDENT"
      ? prisma.lessonProgress.findMany({
          where: {
            userId,
          },
          select: {
            lessonId: true,
          },
        })
      : Promise.resolve([]),
  ]);

  return {
    user,
    users,
    courses,
    attempts,
    quizzes,
    leaderboardUsers,
    completedLessonIds:
      buildCompletedLessonIdSet(
        lessonProgressRows
      ),
  };
};

export const getAnalyticsData = async (userId) => {
  const {
    courses,
    attempts,
    quizzes,
    completedLessonIds,
  } = await getOverviewData(userId);

  const subjectAnalytics =
    buildSubjectAnalytics(attempts);
  const summary = buildSummary({
    courses,
    attempts,
    quizzes,
    subjectAnalytics,
    completedLessonIds,
  });

  return {
    ...summary,
    insights: buildInsights(
      subjectAnalytics
    ),
    performanceTrend: buildPerformanceTrend(
      attempts
    ),
    subjectAnalytics,
    heatmap: buildHeatmap(attempts),
  };
};

export const getDashboardOverview = async (
  userId
) => {
  const {
    user,
    users,
    courses,
    attempts,
    quizzes,
    leaderboardUsers,
    completedLessonIds,
  } = await getOverviewData(userId);

  const subjectAnalytics =
    buildSubjectAnalytics(attempts);
  const summary = buildSummary({
    courses,
    attempts,
    quizzes,
    subjectAnalytics,
    completedLessonIds,
  });
  const attemptedQuizIds = new Set(
    attempts.map((attempt) => attempt.quizId)
  );
  const courseSummaries = courses.map((course) =>
    decorateCourseWithProgress(
      {
        ...course,
        teacher: sanitizeUser(course.teacher),
      },
      completedLessonIds
    )
  );
  const recentActivity = attempts
    .slice(0, 5)
    .map((attempt) => ({
      id: attempt.id,
      type: "quiz",
      title: `Completed ${attempt.quiz.title}`,
      subtitle: attempt.quiz.course.title,
      score: attempt.score,
      createdAt: attempt.createdAt,
    }));
  const upcomingQuizzes = quizzes
    .filter((quiz) =>
      user.role === "STUDENT"
        ? !attemptedQuizIds.has(quiz.id)
        : true
    )
    .slice(0, 4)
    .map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      duration: quiz.duration,
      difficulty: quiz.difficulty,
      courseTitle: quiz.course.title,
      questionsCount: quiz.questions.length,
      createdAt: quiz.createdAt,
    }));
  const insights =
    buildInsights(subjectAnalytics);
  const management =
    buildManagementSnapshot({
      user,
      users,
      courses,
      quizzes,
      attempts,
    });

  return {
    user: sanitizeUser(user),
    summary,
    insights,
    management,
    performanceTrend: buildPerformanceTrend(
      [...attempts].reverse()
    ),
    subjectAnalytics,
    courses: courseSummaries,
    upcomingQuizzes,
    recentActivity,
    achievements: buildAchievements({
      completionRate:
        summary.completionRate,
      totalAttempts: summary.totalAttempts,
      currentStreak:
        summary.currentStreak,
      averageScore:
        summary.averageScore,
      strongestSubject:
        insights.strongestSubject,
    }),
    notifications: buildNotifications({
      upcomingQuizzes,
      recentActivity,
      strongestSubject:
        insights.strongestSubject,
      weakestSubject:
        insights.weakestSubject,
      completionRate:
        summary.completionRate,
      management,
      role: user.role,
    }),
    heatmap: buildHeatmap(attempts),
    leaderboard: buildLeaderboard(
      leaderboardUsers
    ).slice(0, 5),
  };
};

export const getLeaderboardData = async () => {
  const users = await prisma.user.findMany({
    where: {
      role: "STUDENT",
    },
    include: {
      quizAttempts: true,
    },
  });

  return buildLeaderboard(users);
};
