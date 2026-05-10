import {
  BookOpen,
  ChartColumn,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "../common/Button";
import SurfaceCard from "../common/SurfaceCard";

const CourseCard = ({ course }) => {
  const navigate = useNavigate();
  const lessonsCount =
    course.lessonsCount ||
    course.lessons?.length ||
    0;
  const quizzesCount =
    course.quizzesCount ||
    course.quizzes?.length ||
    0;
  const progress = course.progress ?? 0;
  const gradientId = `course-progress-${course.id || course.title?.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "item"}`;

  return (
    <SurfaceCard className="group overflow-hidden p-0 transition duration-300 hover:-translate-y-1.5 hover:border-blue-500/30">
      <img
        src={course.thumbnail}
        alt={course.title}
        className="h-48 w-full object-cover transition duration-500 group-hover:scale-[1.03]"
      />

      <div className="space-y-5 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <span className="inline-flex rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            {course.category}
          </span>

          <div className="relative h-16 w-16 shrink-0">
            <svg
              viewBox="0 0 44 44"
              className="h-16 w-16 -rotate-90"
            >
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="4"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke={`url(#${gradientId})`}
                strokeWidth="4"
                strokeDasharray={113}
                strokeDashoffset={
                  113 - (113 * progress) / 100
                }
                strokeLinecap="round"
              />
              <defs>
                <linearGradient
                  id={gradientId}
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="0%"
                >
                  <stop
                    offset="0%"
                    stopColor="#3B82F6"
                  />
                  <stop
                    offset="100%"
                    stopColor="#8B5CF6"
                  />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-blue-100">
              {progress}%
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-balance">
            {course.title}
          </h2>

          {course.teacher?.name ? (
            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-blue-200">
              {course.teacher.name}
            </p>
          ) : null}

          <p className="mt-3 line-clamp-3 text-sm leading-6 text-[var(--text-muted)]">
            {course.description}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="app-panel rounded-2xl p-3">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-[var(--text-secondary)]">
              <BookOpen className="h-4 w-4" />
            </div>
            <p className="text-lg font-semibold">
              {lessonsCount}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              lessons
            </p>
          </div>

          <div className="app-panel rounded-2xl p-3">
            <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-2xl bg-white/5 text-[var(--text-secondary)]">
              <ChartColumn className="h-4 w-4" />
            </div>
            <p className="text-lg font-semibold">
              {quizzesCount}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              quizzes
            </p>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-[var(--text-secondary)]">
              Course progress
            </span>

            <span className="font-semibold text-blue-200">
              {progress}%
            </span>
          </div>

          <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>

        <Button
          onClick={() =>
            navigate(`/courses/${course.id}`)
          }
          size="md"
        >
          Continue learning
        </Button>
      </div>
    </SurfaceCard>
  );
};

export default CourseCard;
