import {
  useDeferredValue,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import {
  Funnel,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import CourseCard from "../../components/dashboard/CourseCard";
import { fetchCourses } from "../../features/courses/courseSlice";
import { fetchQuizzes } from "../../features/quizzes/quizSlice";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Input from "../../components/common/Input";
import QuizCard from "../../components/quiz/QuizCard";
import {
  quizDateRangeOptions,
  quizDifficultyOptions,
} from "../../utils/constants";

const Courses = () => {
  const dispatch = useDispatch();
  const {
    courses,
    isLoading: isCoursesLoading,
  } = useSelector((state) => state.courses);
  const {
    quizzes,
    isLoading: isQuizzesLoading,
  } = useSelector((state) => state.quiz);
  const { overview } = useSelector(
    (state) => state.analytics
  );
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] =
    useState("All");
  const [
    selectedDifficulty,
    setSelectedDifficulty,
  ] = useState("ALL");
  const [selectedDateRange, setSelectedDateRange] =
    useState("ALL");
  const deferredSearch = useDeferredValue(search);

  useEffect(() => {
    dispatch(
      fetchCourses({
        search: deferredSearch.trim() || undefined,
        category:
          selectedCategory !== "All"
            ? selectedCategory
            : undefined,
      })
    );
  }, [
    deferredSearch,
    dispatch,
    selectedCategory,
  ]);

  useEffect(() => {
    dispatch(
      fetchQuizzes({
        difficulty:
          selectedDifficulty !== "ALL"
            ? selectedDifficulty
            : undefined,
        dateRange:
          selectedDateRange !== "ALL"
            ? selectedDateRange
            : undefined,
      })
    );
  }, [
    dispatch,
    selectedDateRange,
    selectedDifficulty,
  ]);

  const categoryOptions = useMemo(() => {
    const categories = new Set(
      (overview?.courses || []).map(
        (course) => course.category
      )
    );

    return [
      "All",
      ...Array.from(categories).sort(),
    ];
  }, [overview?.courses]);

  const normalizedCourses = courses.map((course) => ({
    ...course,
    lessonsCount:
      course.lessonsCount ||
      course.lessons?.length ||
      0,
    quizzesCount:
      course.quizzesCount ||
      course.quizzes?.length ||
      0,
  }));

  const totalLessons = normalizedCourses.reduce(
    (sum, course) => sum + course.lessonsCount,
    0
  );
  const totalQuizzes = normalizedCourses.reduce(
    (sum, course) => sum + course.quizzesCount,
    0
  );
  const averageProgress = normalizedCourses.length
    ? Math.round(
        normalizedCourses.reduce(
          (sum, course) =>
            sum + (course.progress || 0),
          0
        ) / normalizedCourses.length
      )
    : 0;

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Learning catalog"
        title="Course Portfolio"
        description="Search the course catalog by title or category, then explore quizzes by difficulty and recency with backend-powered filters."
      />

      <SurfaceCard className="grid gap-4 lg:grid-cols-[1.4fr,0.8fr]">
        <div className="space-y-4">
          <Input
            label="Search courses"
            placeholder="Search by title or category"
            icon={Search}
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />

          <div className="flex flex-wrap gap-2">
            {categoryOptions.map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedCategory(category)
                }
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  selectedCategory === category
                    ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white"
                    : "border border-white/10 bg-white/5 text-[var(--text-muted)]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          <div className="app-panel rounded-2xl p-4">
            <p className="text-sm text-[var(--text-muted)]">
              Courses
            </p>
            <p className="mt-2 text-2xl font-bold">
              {normalizedCourses.length}
            </p>
          </div>

          <div className="app-panel rounded-2xl p-4">
            <p className="text-sm text-[var(--text-muted)]">
              Lessons
            </p>
            <p className="mt-2 text-2xl font-bold">
              {totalLessons}
            </p>
          </div>

          <div className="app-panel rounded-2xl p-4">
            <p className="text-sm text-[var(--text-muted)]">
              Avg progress
            </p>
            <p className="mt-2 text-2xl font-bold">
              {averageProgress}%
            </p>
          </div>
        </div>
      </SurfaceCard>

      <SurfaceCard>
        <div className="mb-6 flex items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">
              Responsive Course Grid
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              {totalQuizzes} quizzes distributed across the active catalog.
            </p>
          </div>
        </div>

        {isCoursesLoading ? (
          <div className="flex min-h-[240px] items-center justify-center">
            <Loader size="lg" />
          </div>
        ) : normalizedCourses.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {normalizedCourses.map((course) => (
              <CourseCard
                key={course.id}
                course={course}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No matching courses"
            description="Try a different search term or filter combination."
          />
        )}
      </SurfaceCard>

      <SurfaceCard>
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <h2 className="text-2xl font-bold">
              Quiz Explorer
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Filter quizzes by difficulty or publication date to surface the right assessment faster.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="app-panel rounded-2xl p-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                <Funnel className="h-4 w-4" />
                Difficulty
              </div>
              <select
                value={selectedDifficulty}
                onChange={(event) =>
                  setSelectedDifficulty(
                    event.target.value
                  )
                }
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--text)] outline-none"
              >
                {quizDifficultyOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="app-panel rounded-2xl p-3">
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-[var(--text-secondary)]">
                <SlidersHorizontal className="h-4 w-4" />
                Date range
              </div>
              <select
                value={selectedDateRange}
                onChange={(event) =>
                  setSelectedDateRange(
                    event.target.value
                  )
                }
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-[var(--text)] outline-none"
              >
                {quizDateRangeOptions.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {isQuizzesLoading ? (
          <div className="flex min-h-[220px] items-center justify-center">
            <Loader size="lg" />
          </div>
        ) : quizzes.length ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {quizzes.map((quiz) => (
              <QuizCard
                key={quiz.id}
                quiz={quiz}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            title="No quizzes found"
            description="Adjust the difficulty or date filter to broaden the results."
          />
        )}
      </SurfaceCard>
    </DashboardLayout>
  );
};

export default Courses;
