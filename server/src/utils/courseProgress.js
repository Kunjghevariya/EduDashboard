const roundToWhole = (value) =>
  Math.round(Number(value || 0));

export const buildCompletedLessonIdSet = (
  progressRows = []
) =>
  new Set(
    progressRows.map((progress) => progress.lessonId)
  );

export const decorateLessonsWithProgress = (
  lessons = [],
  completedLessonIds = new Set()
) =>
  lessons.map((lesson) => ({
    ...lesson,
    completed:
      completedLessonIds.has(lesson.id) ||
      Boolean(lesson.completed),
  }));

export const decorateCourseWithProgress = (
  course,
  completedLessonIds = new Set()
) => {
  const lessons = decorateLessonsWithProgress(
    course.lessons || [],
    completedLessonIds
  );
  const lessonsCount = lessons.length;
  const completedLessons = lessons.filter(
    (lesson) => lesson.completed
  ).length;

  return {
    ...course,
    lessons,
    lessonsCount,
    completedLessons,
    quizzesCount: course.quizzes?.length || 0,
    progress: lessonsCount
      ? roundToWhole(
          (completedLessons / lessonsCount) * 100
        )
      : 0,
  };
};
