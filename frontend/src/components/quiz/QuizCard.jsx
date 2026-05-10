import {
  CalendarDays,
  CircleGauge,
  Clock3,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";
import SurfaceCard from "../common/SurfaceCard";
import Button from "../common/Button";
import { formatDate } from "../../utils/formatDate";

const difficultyToneMap = {
  BEGINNER:
    "border-emerald-400/25 bg-emerald-400/12 text-emerald-200",
  INTERMEDIATE:
    "border-blue-400/25 bg-blue-400/12 text-blue-200",
  ADVANCED:
    "border-rose-400/25 bg-rose-400/12 text-rose-200",
};

const QuizCard = ({ quiz }) => {
  const difficultyTone =
    difficultyToneMap[quiz.difficulty] ||
    difficultyToneMap.INTERMEDIATE;

  return (
    <SurfaceCard className="group h-full transition duration-300 hover:-translate-y-1.5 hover:border-blue-500/30">
      <div className="flex h-full flex-col gap-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span
              className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] ${difficultyTone}`}
            >
              {quiz.difficulty
                ?.toLowerCase()
                .replace("_", " ")}
            </span>
            <h3 className="mt-4 text-2xl font-bold text-balance">
              {quiz.title}
            </h3>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {quiz.course?.title ||
                "Course assessment"}
            </p>
          </div>

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200">
            <Sparkles className="h-5 w-5" />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="app-panel rounded-2xl p-3">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 text-[var(--text-secondary)]">
              <CircleGauge className="h-4 w-4" />
            </div>
            <p className="text-lg font-semibold">
              {quiz.questionsCount ||
                quiz.questions?.length ||
                0}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              questions
            </p>
          </div>

          <div className="app-panel rounded-2xl p-3">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 text-[var(--text-secondary)]">
              <Clock3 className="h-4 w-4" />
            </div>
            <p className="text-lg font-semibold">
              {quiz.duration}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              minutes
            </p>
          </div>

          <div className="app-panel rounded-2xl p-3">
            <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-2xl bg-white/5 text-[var(--text-secondary)]">
              <CalendarDays className="h-4 w-4" />
            </div>
            <p className="text-sm font-semibold">
              {formatDate(quiz.createdAt)}
            </p>
            <p className="text-xs text-[var(--text-muted)]">
              published
            </p>
          </div>
        </div>

        <div className="mt-auto">
          <Button
            as={Link}
            to={`/quizzes/${quiz.id}`}
            size="md"
          >
            Open quiz
          </Button>
        </div>
      </div>
    </SurfaceCard>
  );
};

export default QuizCard;
