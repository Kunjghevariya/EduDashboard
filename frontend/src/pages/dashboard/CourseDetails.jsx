import {
  useEffect,
  useState,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import {
  Link,
  useParams,
} from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  ListChecks,
  PlayCircle,
} from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "../../components/layout/DashboardLayout";
import {
  completeLesson,
  fetchCourseById,
  fetchLessons,
} from "../../features/courses/courseSlice";
import Button from "../../components/common/Button";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";

const CourseDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const {
    selectedCourse,
    lessons,
    isLoading,
  } = useSelector((state) => state.courses);
  const [activeLessonId, setActiveLessonId] =
    useState(null);

  useEffect(() => {
    dispatch(fetchCourseById(id));
    dispatch(fetchLessons(id));
  }, [dispatch, id]);

  const activeLesson =
    lessons.find(
      (lesson) => lesson.id === activeLessonId
    ) || lessons[0] || null;

  const quizzes =
    selectedCourse?.quizzes || [];
  const lessonsCount = lessons.length;
  const completedLessons = lessons.filter(
    (lesson) => lesson.completed
  ).length;
  const progress = lessonsCount
    ? Math.round(
        (completedLessons / lessonsCount) * 100
      )
    : 0;
  const handleCompleteLesson = async () => {
    try {
      await dispatch(
        completeLesson(activeLesson.id)
      ).unwrap();

      toast.success(
        "Lesson completed. Progress updated."
      );
    } catch (error) {
      toast.error(
        error || "Could not update lesson progress."
      );
    }
  };

  return (
    <DashboardLayout>
      {!selectedCourse && isLoading ? (
        <SurfaceCard className="flex min-h-[320px] items-center justify-center">
          <Loader size="lg" />
        </SurfaceCard>
      ) : selectedCourse ? (
        <>
          <PageHeader
            eyebrow="Course workspace"
            title={selectedCourse.title}
            description={selectedCourse.description}
            action={
              quizzes[0] ? (
                <Button
                  as={Link}
                  to={`/quizzes/${quizzes[0].id}`}
                  size="lg"
                  fullWidth={false}
                >
                  Launch quiz
                </Button>
              ) : null
            }
          />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SurfaceCard className="p-4">
              <p className="text-sm text-[var(--text-muted)]">
                Category
              </p>
              <p className="mt-2 text-2xl font-bold">
                {selectedCourse.category}
              </p>
            </SurfaceCard>

            <SurfaceCard className="p-4">
              <p className="text-sm text-[var(--text-muted)]">
                Lessons
              </p>
              <p className="mt-2 text-2xl font-bold">
                {lessonsCount}
              </p>
            </SurfaceCard>

            <SurfaceCard className="p-4">
              <p className="text-sm text-[var(--text-muted)]">
                Quizzes
              </p>
              <p className="mt-2 text-2xl font-bold">
                {quizzes.length}
              </p>
            </SurfaceCard>

            <SurfaceCard className="p-4">
              <p className="text-sm text-[var(--text-muted)]">
                Progress
              </p>
              <p className="mt-2 text-2xl font-bold">
                {progress}%
              </p>
            </SurfaceCard>
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.92fr,1.08fr]">
            <SurfaceCard className="h-fit">
              <div className="mb-6 flex items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">
                    Lesson Map
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Choose a lesson to focus your workspace.
                  </p>
                </div>

                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {completedLessons}/{lessonsCount} done
                </span>
              </div>

              {lessons.length ? (
                <div className="space-y-3">
                  {lessons.map((lesson, index) => (
                    <button
                      key={lesson.id}
                      onClick={() =>
                        setActiveLessonId(lesson.id)
                      }
                      className={`w-full rounded-[24px] border p-4 text-left transition ${
                        activeLesson?.id === lesson.id
                          ? "border-blue-500/45 bg-blue-500/10"
                          : "border-white/8 bg-white/[0.03] hover:border-blue-500/20 hover:bg-white/[0.06]"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
                            Lesson {index + 1}
                          </p>
                          <p className="mt-2 font-semibold text-balance">
                            {lesson.title}
                          </p>
                        </div>

                        {lesson.completed ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                        ) : (
                          <PlayCircle className="h-5 w-5 text-[var(--text-muted)]" />
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No lessons yet"
                  description="Create course lessons in the backend to activate this workspace."
                />
              )}
            </SurfaceCard>

            <SurfaceCard strong>
              {activeLesson ? (
                <div className="space-y-6">
                  <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">
                        Active lesson
                      </p>
                      <h2 className="mt-2 text-3xl font-bold text-balance">
                        {activeLesson.title}
                      </h2>
                    </div>

                    <Button
                      variant={
                        activeLesson.completed
                          ? "secondary"
                          : "primary"
                      }
                      size="lg"
                      fullWidth={false}
                      disabled={activeLesson.completed}
                      onClick={
                        handleCompleteLesson
                      }
                    >
                      {activeLesson.completed
                        ? "Completed"
                        : "Mark complete"}
                    </Button>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="app-panel rounded-[24px] p-5">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/12 text-blue-200">
                        <BookOpen className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold">
                        Lesson Brief
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                        This workspace focuses on structured understanding, practical implementation, and production-aware execution for the current lesson.
                      </p>
                    </div>

                    <div className="app-panel rounded-[24px] p-5">
                      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/12 text-violet-200">
                        <ListChecks className="h-5 w-5" />
                      </div>
                      <h3 className="text-lg font-semibold">
                        Outcome
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                        Finish this lesson to improve overall course completion and unlock a clearer readiness signal before the next quiz.
                      </p>
                    </div>
                  </div>

                  <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-5">
                    <h3 className="text-xl font-bold">
                      Quiz Availability
                    </h3>
                    <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                      {quizzes.length
                        ? "Assess the course immediately using the available quiz below."
                        : "No quiz is connected to this course yet."}
                    </p>

                    <div className="mt-5 space-y-3">
                      {quizzes.length ? (
                        quizzes.map((quiz) => (
                          <div
                            key={quiz.id}
                            className="app-panel flex flex-col gap-3 rounded-[24px] p-4 sm:flex-row sm:items-center sm:justify-between"
                          >
                            <div>
                              <p className="font-semibold">
                                {quiz.title}
                              </p>
                              <p className="mt-1 text-sm text-[var(--text-muted)]">
                                {quiz.questions?.length || 0} questions • {quiz.duration} minutes • {quiz.difficulty
                                  ?.toLowerCase()
                                  .replace("_", " ")}
                              </p>
                            </div>

                            <Button
                              as={Link}
                              to={`/quizzes/${quiz.id}`}
                              size="md"
                              fullWidth={false}
                            >
                              Open quiz
                            </Button>
                          </div>
                        ))
                      ) : (
                        <EmptyState
                          title="Quiz not available"
                          description="Add quizzes to the course in the backend to connect assessments here."
                        />
                      )}
                    </div>
                  </div>
                </div>
              ) : (
                <EmptyState
                  title="Select a lesson"
                  description="Choose a lesson from the course map to open its workspace."
                />
              )}
            </SurfaceCard>
          </div>
        </>
      ) : (
        <EmptyState
          title="Course unavailable"
          description="This course could not be loaded. Check the backend seed data or the selected course id."
        />
      )}
    </DashboardLayout>
  );
};

export default CourseDetails;
