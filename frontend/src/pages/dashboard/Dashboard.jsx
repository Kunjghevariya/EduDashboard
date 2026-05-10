import { useEffect } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Clock3,
  Flame,
  Rocket,
  Sparkles,
  Target,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import StatsCard from "../../components/dashboard/StatsCard";
import CourseCard from "../../components/dashboard/CourseCard";
import ActivityTimeline from "../../components/dashboard/ActivityTimeline";
import ActivityHeatmap from "../../components/dashboard/ActivityHeatmap";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import Loader from "../../components/common/Loader";
import SurfaceCard from "../../components/common/SurfaceCard";
import { fetchAnalyticsOverview } from "../../features/analytics/analyticsSlice";
import { getDayGreeting } from "../../utils/dayGreeting";

const Dashboard = () => {
  const dispatch = useDispatch();
  const {
    overview,
    isOverviewLoading,
  } = useSelector((state) => state.analytics);
  const { user } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(fetchAnalyticsOverview());
  }, [dispatch]);

  const summary = overview?.summary || {};
  const featuredCourses =
    overview?.courses?.slice(0, 3) || [];
  const upcomingQuizzes =
    overview?.upcomingQuizzes || [];
  const leaderboard =
    overview?.leaderboard || [];
  const achievements =
    overview?.achievements || [];
  const management =
    overview?.management || null;
  const nextQuiz = upcomingQuizzes[0];
  const greeting = getDayGreeting();
  const isOperator =
    user?.role === "TEACHER" ||
    user?.role === "ADMIN";
  const heroMetrics = isOperator
    ? user?.role === "ADMIN"
      ? [
          {
            label: "Platform teachers",
            value: `${management?.totalTeachers || 0}`,
          },
          {
            label: "Active students",
            value: `${management?.totalStudents || 0}`,
          },
          {
            label: "Live quizzes",
            value: `${management?.totalQuizzes || 0}`,
          },
        ]
      : [
          {
            label: "Managed courses",
            value: `${management?.managedCourses || 0}`,
          },
          {
            label: "Published lessons",
            value: `${management?.publishedLessons || 0}`,
          },
          {
            label: "Published quizzes",
            value: `${management?.publishedQuizzes || 0}`,
          },
        ]
    : [
        {
          label: "Current streak",
          value: `${summary.currentStreak || 0} days`,
        },
        {
          label: "Lessons completed",
          value: `${summary.completedLessons || 0}`,
        },
        {
          label: "Upcoming quiz",
          value:
            nextQuiz?.title || "No quiz queued",
        },
      ];

  return (
    <DashboardLayout>
      <motion.section
        initial={{
          opacity: 0,
          y: 24,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className="app-surface-strong app-hero-gradient glass-outline relative overflow-hidden rounded-[34px] px-6 py-8 sm:px-8"
      >
        <div className="animate-float absolute -left-10 top-8 h-28 w-28 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="animate-float-slow absolute right-10 top-10 h-32 w-32 rounded-full bg-violet-500/18 blur-3xl" />
        <div className="absolute bottom-0 right-[12%] h-24 w-24 rounded-full border border-white/10 bg-white/5" />

        <div className="relative grid gap-8 xl:grid-cols-[1.25fr,0.75fr]">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
              <Sparkles className="h-4 w-4" />
              Interactive Learning Dashboard
            </div>

            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-bold text-balance sm:text-5xl lg:text-6xl">
                {greeting},{" "}
                {user?.name?.split(" ")[0] || "Learner"} 👋
              </h1>

              <p className="max-w-2xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
                {isOperator
                  ? "Your operational command center is live. Publish content, manage the teaching roster, and keep learners informed through real-time product signals."
                  : "Your AI-inspired learning workspace is live. Track progress, keep momentum, and move faster through analytics-backed study decisions."}
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {heroMetrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className="app-panel rounded-[24px] p-4"
                >
                  <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {metric.label}
                  </p>
                  <p className="mt-3 flex items-center gap-2 text-3xl font-bold">
                    {index === 0 ? (
                      <Flame className="h-6 w-6 text-amber-300" />
                    ) : null}
                    {metric.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Button
                as={Link}
                to={
                  isOperator
                    ? "/workspace"
                    : "/courses"
                }
                size="lg"
                fullWidth={false}
              >
                {isOperator
                  ? "Open workspace"
                  : "Continue learning"}
              </Button>

              <Button
                as={Link}
                to="/analytics"
                variant="secondary"
                size="lg"
                fullWidth={false}
              >
                Open analytics
              </Button>
            </div>
          </div>

          <SurfaceCard className="border-white/8 bg-white/[0.04]">
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">
              Next priority
            </p>

            <div className="mt-5 space-y-4">
              <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-sm text-[var(--text-muted)]">
                  Upcoming assessment
                </p>
                <p className="mt-2 text-2xl font-bold text-balance">
                  {nextQuiz?.title || "All clear"}
                </p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {nextQuiz
                    ? `${nextQuiz.questionsCount} questions • ${nextQuiz.duration} minutes`
                    : "Your queue is clear for now. Review analytics or continue a course."}
                </p>
              </div>

              <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-sm text-[var(--text-muted)]">
                  Strongest category
                </p>
                <p className="mt-2 text-2xl font-bold">
                  {summary.strongestSubject?.subject || "Pending"}
                </p>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  {summary.strongestSubject
                    ? `${summary.strongestSubject.average}% average score`
                    : "Complete quizzes to unlock subject intelligence."}
                </p>
              </div>

              <div className="rounded-[24px] border border-white/8 bg-white/[0.04] p-4">
                <p className="text-sm text-[var(--text-muted)]">
                  Average score
                </p>
                <p className="mt-2 text-3xl font-bold">
                  {summary.averageScore || 0}%
                </p>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </motion.section>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatsCard
          title={
            isOperator
              ? "Platform score"
              : "Score"
          }
          value={`${summary.averageScore || 0}%`}
          numericValue={summary.averageScore || 0}
          suffix="%"
          growth={
            isOperator
              ? "Operational learning signal"
              : "Trend improving this week"
          }
          description={
            isOperator
              ? "Average score across tracked quiz activity."
              : "Average score across quiz attempts."
          }
          icon={Target}
          trendPoints={[28, 38, 52, 64, 70, summary.averageScore || 0]}
        />
        <StatsCard
          title={
            isOperator
              ? "Courses"
              : "Courses"
          }
          value={summary.totalCourses || 0}
          numericValue={summary.totalCourses || 0}
          growth="Catalog synced and ready"
          description={
            isOperator
              ? "Catalog entities available across the platform."
              : "Active courses available in your workspace."
          }
          icon={BookOpen}
          trendPoints={[8, 16, 24, 30, 42, 50]}
        />
        <StatsCard
          title={
            isOperator
              ? "Quizzes"
              : "Lessons"
          }
          value={
            isOperator
              ? summary.totalQuizzes || 0
              : summary.completedLessons || 0
          }
          numericValue={
            isOperator
              ? summary.totalQuizzes || 0
              : summary.completedLessons || 0
          }
          growth={
            isOperator
              ? "Publishing pipeline active"
              : "Completion momentum active"
          }
          description={
            isOperator
              ? "Quizzes available across the catalog."
              : "Lessons finished and tracked through backend progress."
          }
          icon={Rocket}
          trendPoints={[12, 26, 34, 46, 58, 72]}
        />
        <StatsCard
          title={
            isOperator
              ? "Attempts"
              : "Streak"
          }
          value={
            isOperator
              ? summary.totalAttempts || 0
              : summary.currentStreak || 0
          }
          numericValue={
            isOperator
              ? summary.totalAttempts || 0
              : summary.currentStreak || 0
          }
          growth={
            isOperator
              ? "Learner activity captured"
              : "Daily learning consistency"
          }
          description={
            isOperator
              ? "Backend attempts contributing to platform intelligence."
              : "Consecutive active study days."
          }
          icon={Clock3}
          trendPoints={[20, 24, 34, 48, 60, 74]}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.15fr,0.85fr]">
        <SurfaceCard>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-bold">
                Featured Courses
              </h2>
              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Continue your highest-impact learning tracks with progress-aware cards.
              </p>
            </div>

            <Link
              to="/courses"
              className="text-sm font-semibold text-blue-300"
            >
              View all
            </Link>
          </div>

          {isOverviewLoading && !overview ? (
            <div className="flex min-h-[280px] items-center justify-center">
              <Loader size="lg" />
            </div>
          ) : featuredCourses.length ? (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {featuredCourses.map((course) => (
                <CourseCard
                  key={course.id}
                  course={course}
                />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No courses yet"
              description="Add courses from the backend or seed the database to see the dashboard populate."
            />
          )}
        </SurfaceCard>

        <ActivityTimeline
          items={overview?.recentActivity}
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
        <SurfaceCard>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Momentum Badges
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Gamified milestones that make the platform feel alive.
            </p>
          </div>

          {achievements.length ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="app-panel rounded-[24px] p-4"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200">
                    <Award className="h-5 w-5" />
                  </div>
                  <p className="text-lg font-semibold">
                    {achievement.title}
                  </p>
                  <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                    {achievement.description}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Achievements locked"
              description="Keep studying and submitting quizzes to unlock milestone badges."
            />
          )}
        </SurfaceCard>

        <ActivityHeatmap
          items={overview?.heatmap}
          title="Consistency Heatmap"
          description="A glanceable view of your learning intensity over the last four weeks."
        />
      </div>

      <div className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
        <SurfaceCard>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Upcoming Quizzes
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Priority assessments that are still open to attempt.
            </p>
          </div>

          {upcomingQuizzes.length ? (
            <div className="space-y-4">
              {upcomingQuizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="app-panel flex flex-col gap-4 rounded-[24px] p-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div>
                    <p className="text-lg font-semibold">
                      {quiz.title}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {quiz.courseTitle}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {quiz.duration} min
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                      {quiz.questionsCount} questions
                    </span>
                    <Button
                      as={Link}
                      to={`/quizzes/${quiz.id}`}
                      size="sm"
                      fullWidth={false}
                    >
                      Start
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="All caught up"
              description="No upcoming quizzes are waiting right now. New assessments will appear here automatically."
            />
          )}
        </SurfaceCard>

        <SurfaceCard>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Leaderboard Snapshot
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Top learners ranked from real backend attempt data.
            </p>
          </div>

          {leaderboard.length ? (
            <div className="space-y-4">
              {leaderboard.map((student, index) => (
                <div
                  key={student.id}
                  className="app-panel flex items-center justify-between gap-4 rounded-[24px] p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-violet-400 font-bold text-slate-950">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-semibold">
                        {student.name}
                      </p>
                      <p className="text-sm text-[var(--text-muted)]">
                        {student.totalAttempts} attempts
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-bold">
                      {student.averageScore}%
                    </p>
                    <p className="text-sm text-[var(--text-muted)]">
                      avg score
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              title="No leaderboard data"
              description="Once students submit quizzes, rankings will appear automatically."
            />
          )}
        </SurfaceCard>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
