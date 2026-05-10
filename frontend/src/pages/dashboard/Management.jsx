import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  BookPlus,
  ClipboardList,
  GraduationCap,
  Plus,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Button from "../../components/common/Button";
import Input from "../../components/common/Input";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { getCourses, createCourse } from "../../api/course.api";
import { createLesson } from "../../api/lesson.api";
import {
  createQuiz,
  getQuizzes,
} from "../../api/quiz.api";
import {
  createTeacher,
  getUsers,
} from "../../api/user.api";
import { fetchAnalyticsOverview } from "../../features/analytics/analyticsSlice";
import { quizDifficultyOptions } from "../../utils/constants";

const createEmptyQuestion = () => ({
  question: "",
  optionA: "",
  optionB: "",
  optionC: "",
  optionD: "",
  correctAnswer: "",
});

const selectClassName =
  "w-full rounded-2xl border border-[color:var(--border)] bg-white/5 px-4 py-3 text-[var(--text)] outline-none transition duration-200 focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10";

const textareaClassName =
  "min-h-[132px] w-full rounded-2xl border border-[color:var(--border)] bg-white/5 px-4 py-3 text-[var(--text)] outline-none transition duration-200 placeholder:text-[var(--text-muted)] focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10";

const metricConfig = {
  ADMIN: [
    {
      label: "Teachers",
      key: "totalTeachers",
      icon: ShieldCheck,
    },
    {
      label: "Students",
      key: "totalStudents",
      icon: Users,
    },
    {
      label: "Courses",
      key: "totalCourses",
      icon: GraduationCap,
    },
    {
      label: "Attempts",
      key: "activeAttempts",
      icon: ClipboardList,
    },
  ],
  TEACHER: [
    {
      label: "Managed courses",
      key: "managedCourses",
      icon: GraduationCap,
    },
    {
      label: "Lessons published",
      key: "publishedLessons",
      icon: BookPlus,
    },
    {
      label: "Quizzes published",
      key: "publishedQuizzes",
      icon: ClipboardList,
    },
    {
      label: "Learner attempts",
      key: "learnerAttempts",
      icon: Users,
    },
  ],
};

const fetchWorkspaceData = async (user) => {
  const [courses, quizzes, teachers] =
    await Promise.all([
      getCourses(
        user?.role === "TEACHER"
          ? {
              teacherId: user.id,
            }
          : {}
      ),
      getQuizzes(),
      user?.role === "ADMIN"
        ? getUsers({
            role: "TEACHER",
          })
        : Promise.resolve([]),
    ]);

  return {
    courses,
    quizzes:
      user?.role === "TEACHER"
        ? quizzes.filter(
            (quiz) =>
              quiz.course?.teacher?.id === user.id
          )
        : quizzes,
    teachers,
  };
};

const getApiErrorMessage = (
  error,
  fallbackMessage
) => {
  const detailMessage =
    error?.response?.data?.details?.[0]
      ?.message;

  return (
    detailMessage ||
    error?.response?.data?.message ||
    fallbackMessage
  );
};

const Management = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const {
    overview,
    isOverviewLoading,
  } = useSelector((state) => state.analytics);
  const [workspaceLoading, setWorkspaceLoading] =
    useState(true);
  const [managedCourses, setManagedCourses] =
    useState([]);
  const [teacherRoster, setTeacherRoster] =
    useState([]);
  const [quizInventory, setQuizInventory] =
    useState([]);
  const [teacherForm, setTeacherForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [courseForm, setCourseForm] = useState({
    title: "",
    category: "",
    thumbnail:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
    description: "",
    teacherId: "",
  });
  const [lessonForm, setLessonForm] = useState({
    courseId: "",
    title: "",
  });
  const [quizForm, setQuizForm] = useState({
    courseId: "",
    title: "",
    duration: 15,
    difficulty: "INTERMEDIATE",
    questions: [
      createEmptyQuestion(),
      createEmptyQuestion(),
    ],
  });
  const [
    activeSubmit,
    setActiveSubmit,
  ] = useState(null);

  const management =
    overview?.management || null;

  useEffect(() => {
    let isMounted = true;

    dispatch(fetchAnalyticsOverview());

    (async () => {
      try {
        const {
          courses,
          quizzes,
          teachers,
        } = await fetchWorkspaceData(user);

        if (!isMounted) {
          return;
        }

        setManagedCourses(courses);
        setQuizInventory(quizzes);
        setTeacherRoster(teachers);
      } catch (error) {
        if (isMounted) {
          toast.error(
            error.response?.data?.message ||
              "Could not load the management workspace."
          );
        }
      } finally {
        if (isMounted) {
          setWorkspaceLoading(false);
        }
      }
    })();

    return () => {
      isMounted = false;
    };
  }, [dispatch, user]);

  const availableCourses = useMemo(
    () =>
      managedCourses.map((course) => ({
        id: course.id,
        label: `${course.title} • ${course.category}`,
      })),
    [managedCourses]
  );

  const metrics =
    metricConfig[user?.role] || [];

  const handleTeacherChange = (event) => {
    const { name, value } = event.target;

    setTeacherForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleCourseChange = (event) => {
    const { name, value } = event.target;

    setCourseForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleLessonChange = (event) => {
    const { name, value } = event.target;

    setLessonForm((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleQuizChange = (event) => {
    const { name, value } = event.target;

    setQuizForm((current) => ({
      ...current,
      [name]:
        name === "duration" ? Number(value) : value,
    }));
  };

  const handleQuestionChange = (
    index,
    field,
    value
  ) => {
    setQuizForm((current) => ({
      ...current,
      questions: current.questions.map(
        (question, questionIndex) => {
          if (questionIndex !== index) {
            return question;
          }

          const nextQuestion = {
            ...question,
            [field]: value,
          };

          if (
            ["optionA", "optionB", "optionC", "optionD"].includes(
              field
            ) &&
            nextQuestion.correctAnswer &&
            ![
              nextQuestion.optionA,
              nextQuestion.optionB,
              nextQuestion.optionC,
              nextQuestion.optionD,
            ].includes(nextQuestion.correctAnswer)
          ) {
            nextQuestion.correctAnswer = "";
          }

          return nextQuestion;
        }
      ),
    }));
  };

  const addQuestion = () => {
    setQuizForm((current) => ({
      ...current,
      questions: [
        ...current.questions,
        createEmptyQuestion(),
      ],
    }));
  };

  const removeQuestion = (index) => {
    setQuizForm((current) => ({
      ...current,
      questions: current.questions.filter(
        (_, questionIndex) =>
          questionIndex !== index
      ),
    }));
  };

  const refreshWorkspace = async () => {
    setWorkspaceLoading(true);

    try {
      const {
        courses,
        quizzes,
        teachers,
      } = await fetchWorkspaceData(user);

      setManagedCourses(courses);
      setQuizInventory(quizzes);
      setTeacherRoster(teachers);

      await dispatch(fetchAnalyticsOverview());
    } finally {
      setWorkspaceLoading(false);
    }
  };

  const validateTeacherForm = () => {
    if (teacherForm.name.trim().length < 3) {
      toast.error(
        "Teacher name must be at least 3 characters."
      );
      return false;
    }

    if (!teacherForm.email.includes("@")) {
      toast.error("Enter a valid teacher email.");
      return false;
    }

    if (teacherForm.password.length < 6) {
      toast.error(
        "Teacher password must be at least 6 characters."
      );
      return false;
    }

    return true;
  };

  const validateCourseForm = () => {
    if (courseForm.title.trim().length < 3) {
      toast.error(
        "Course title must be at least 3 characters."
      );
      return false;
    }

    if (courseForm.category.trim().length < 2) {
      toast.error(
        "Course category must be at least 2 characters."
      );
      return false;
    }

    if (courseForm.thumbnail.trim().length < 1) {
      toast.error("Course thumbnail is required.");
      return false;
    }

    if (courseForm.description.trim().length < 10) {
      toast.error(
        "Course description must be at least 10 characters."
      );
      return false;
    }

    return true;
  };

  const validateLessonForm = () => {
    if (!lessonForm.courseId) {
      toast.error("Select a course for the lesson.");
      return false;
    }

    if (lessonForm.title.trim().length < 3) {
      toast.error(
        "Lesson title must be at least 3 characters."
      );
      return false;
    }

    return true;
  };

  const validateQuizForm = () => {
    if (!quizForm.courseId) {
      toast.error("Select a course for the quiz.");
      return false;
    }

    if (quizForm.title.trim().length < 3) {
      toast.error(
        "Quiz title must be at least 3 characters."
      );
      return false;
    }

    if (Number(quizForm.duration) < 1) {
      toast.error(
        "Quiz duration must be greater than 0."
      );
      return false;
    }

    for (const [index, question] of quizForm.questions.entries()) {
      if (question.question.trim().length < 5) {
        toast.error(
          `Question ${index + 1} must be at least 5 characters.`
        );
        return false;
      }

      const options = [
        question.optionA,
        question.optionB,
        question.optionC,
        question.optionD,
      ].map((option) => option.trim());

      if (options.some((option) => !option)) {
        toast.error(
          `Question ${index + 1} must fill all four options.`
        );
        return false;
      }

      if (!options.includes(question.correctAnswer.trim())) {
        toast.error(
          `Question ${index + 1} must select a valid correct answer.`
        );
        return false;
      }
    }

    return true;
  };

  const handleCreateTeacher = async (
    event
  ) => {
    event.preventDefault();

    if (!validateTeacherForm()) {
      return;
    }

    setActiveSubmit("teacher");

    try {
      await createTeacher(teacherForm);
      toast.success(
        "Teacher profile created successfully."
      );
      setTeacherForm({
        name: "",
        email: "",
        password: "",
      });
      await refreshWorkspace();
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Could not create teacher."
        )
      );
    } finally {
      setActiveSubmit(null);
    }
  };

  const handleCreateCourse = async (
    event
  ) => {
    event.preventDefault();

    if (!validateCourseForm()) {
      return;
    }

    setActiveSubmit("course");

    try {
      await createCourse({
        ...courseForm,
        teacherId:
          user?.role === "ADMIN" &&
          courseForm.teacherId
            ? Number(courseForm.teacherId)
            : undefined,
      });
      toast.success(
        "Course created and students have been notified."
      );
      setCourseForm((current) => ({
        ...current,
        title: "",
        category: "",
        description: "",
        teacherId: "",
      }));
      await refreshWorkspace();
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Could not create course."
        )
      );
    } finally {
      setActiveSubmit(null);
    }
  };

  const handleCreateLesson = async (
    event
  ) => {
    event.preventDefault();

    if (!validateLessonForm()) {
      return;
    }

    setActiveSubmit("lesson");

    try {
      await createLesson({
        ...lessonForm,
        courseId: Number(lessonForm.courseId),
      });
      toast.success(
        "Lesson created and live updates are ready."
      );
      setLessonForm({
        courseId: lessonForm.courseId,
        title: "",
      });
      await refreshWorkspace();
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Could not create lesson."
        )
      );
    } finally {
      setActiveSubmit(null);
    }
  };

  const handleCreateQuiz = async (
    event
  ) => {
    event.preventDefault();

    if (!validateQuizForm()) {
      return;
    }

    setActiveSubmit("quiz");

    try {
      await createQuiz({
        ...quizForm,
        courseId: Number(quizForm.courseId),
        duration: Number(quizForm.duration),
      });
      toast.success(
        "Quiz published and live notifications were sent."
      );
      setQuizForm({
        courseId: quizForm.courseId,
        title: "",
        duration: 15,
        difficulty: "INTERMEDIATE",
        questions: [
          createEmptyQuestion(),
          createEmptyQuestion(),
        ],
      });
      await refreshWorkspace();
    } catch (error) {
      toast.error(
        getApiErrorMessage(
          error,
          "Could not publish quiz."
        )
      );
    } finally {
      setActiveSubmit(null);
    }
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Operations hub"
        title={
          user?.role === "ADMIN"
            ? "Admin Workspace"
            : "Teacher Workspace"
        }
        description="Provision teachers, publish courses, ship new lessons, and push live quiz availability from one responsive control center."
      />

      <SurfaceCard
        strong
        className="app-hero-gradient overflow-hidden"
      >
        <div className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-blue-200">
              <Sparkles className="h-4 w-4" />
              Real-time publishing
            </div>

            <div>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Build the platform, not just the content.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                Every course, lesson, and quiz you publish here feeds the same mobile-first learner experience and the live notification stream in real time.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {metrics.map((metric) => {
              const Icon = metric.icon;

              return (
                <div
                  key={metric.key}
                  className="app-panel rounded-[26px] p-4"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-blue-200">
                    <Icon className="h-5 w-5" />
                  </div>
                  <p className="text-sm text-[var(--text-muted)]">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-3xl font-bold">
                    {management?.[metric.key] || 0}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </SurfaceCard>

      {workspaceLoading || isOverviewLoading ? (
        <SurfaceCard className="flex min-h-[320px] items-center justify-center">
          <Loader size="lg" />
        </SurfaceCard>
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-[1fr,1fr]">
            {user?.role === "ADMIN" ? (
              <SurfaceCard>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold">
                    Create Teacher
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Provision new teachers with secured access to the course publishing workspace.
                  </p>
                </div>

                <form
                  className="space-y-4"
                  onSubmit={handleCreateTeacher}
                >
                  <Input
                    label="Teacher name"
                    name="name"
                    value={teacherForm.name}
                    onChange={handleTeacherChange}
                    placeholder="Enter teacher full name"
                  />
                  <Input
                    label="Email address"
                    name="email"
                    type="email"
                    value={teacherForm.email}
                    onChange={handleTeacherChange}
                    placeholder="teacher@school.com"
                  />
                  <Input
                    label="Temporary password"
                    name="password"
                    type="password"
                    value={teacherForm.password}
                    onChange={handleTeacherChange}
                    placeholder="Minimum 6 characters"
                  />

                  <Button
                    type="submit"
                    size="lg"
                    disabled={
                      activeSubmit === "teacher"
                    }
                  >
                    <ShieldCheck className="h-4 w-4" />
                    {activeSubmit === "teacher"
                      ? "Creating teacher..."
                      : "Create teacher"}
                  </Button>
                </form>
              </SurfaceCard>
            ) : null}

            <SurfaceCard>
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Publish Course
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Create new catalog entries with ownership, category data, and responsive thumbnail coverage.
                </p>
              </div>

              <form
                className="space-y-4"
                onSubmit={handleCreateCourse}
              >
                <Input
                  label="Course title"
                  name="title"
                  value={courseForm.title}
                  onChange={handleCourseChange}
                  placeholder="Advanced React Systems"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Input
                    label="Category"
                    name="category"
                    value={courseForm.category}
                    onChange={handleCourseChange}
                    placeholder="Frontend Engineering"
                  />
                  <Input
                    label="Thumbnail URL"
                    name="thumbnail"
                    value={courseForm.thumbnail}
                    onChange={handleCourseChange}
                    placeholder="https://..."
                  />
                </div>
                {user?.role === "ADMIN" ? (
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[var(--text-secondary)]">
                      Assign teacher
                    </label>
                    <select
                      name="teacherId"
                      value={courseForm.teacherId}
                      onChange={handleCourseChange}
                      className={selectClassName}
                    >
                      <option value="">
                        Unassigned
                      </option>
                      {teacherRoster.map((teacher) => (
                        <option
                          key={teacher.id}
                          value={teacher.id}
                        >
                          {teacher.name}
                        </option>
                      ))}
                    </select>
                  </div>
                ) : null}
                <div className="flex flex-col gap-2">
                  <label className="text-sm font-medium text-[var(--text-secondary)]">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={courseForm.description}
                    onChange={handleCourseChange}
                    placeholder="Describe the outcomes, audience, and learning path."
                    className={textareaClassName}
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  disabled={
                    activeSubmit === "course"
                  }
                >
                  <BookPlus className="h-4 w-4" />
                  {activeSubmit === "course"
                    ? "Publishing course..."
                    : "Create course"}
                </Button>
              </form>
            </SurfaceCard>
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
            <SurfaceCard>
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Add Lesson
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Extend an existing course and keep student updates flowing automatically.
                </p>
              </div>

              {availableCourses.length ? (
                <form
                  className="space-y-4"
                  onSubmit={handleCreateLesson}
                >
                  <div className="flex flex-col gap-2">
                    <label className="text-sm font-medium text-[var(--text-secondary)]">
                      Course
                    </label>
                    <select
                      name="courseId"
                      value={lessonForm.courseId}
                      onChange={handleLessonChange}
                      className={selectClassName}
                    >
                      <option value="">
                        Select a course
                      </option>
                      {availableCourses.map((course) => (
                        <option
                          key={course.id}
                          value={course.id}
                        >
                          {course.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  <Input
                    label="Lesson title"
                    name="title"
                    value={lessonForm.title}
                    onChange={handleLessonChange}
                    placeholder="Hooks, Effects, and App Architecture"
                  />

                  <Button
                    type="submit"
                    size="lg"
                    disabled={
                      activeSubmit === "lesson"
                    }
                  >
                    <Plus className="h-4 w-4" />
                    {activeSubmit === "lesson"
                      ? "Adding lesson..."
                      : "Create lesson"}
                  </Button>
                </form>
              ) : (
                <EmptyState
                  title="No courses available"
                  description="Create a course first to unlock lesson publishing."
                />
              )}
            </SurfaceCard>

            <SurfaceCard>
              <div className="mb-6 flex items-start justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold">
                    Publish Quiz
                  </h2>
                  <p className="mt-2 text-sm text-[var(--text-muted)]">
                    Push a new assessment live with difficulty metadata and instant student notifications.
                  </p>
                </div>

                <Button
                  variant="secondary"
                  size="sm"
                  fullWidth={false}
                  onClick={addQuestion}
                >
                  <Plus className="h-4 w-4" />
                  Add question
                </Button>
              </div>

              {availableCourses.length ? (
                <form
                  className="space-y-5"
                  onSubmit={handleCreateQuiz}
                >
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div className="flex flex-col gap-2 sm:col-span-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)]">
                        Course
                      </label>
                      <select
                        name="courseId"
                        value={quizForm.courseId}
                        onChange={handleQuizChange}
                        className={selectClassName}
                      >
                        <option value="">
                          Select a course
                        </option>
                        {availableCourses.map((course) => (
                          <option
                            key={course.id}
                            value={course.id}
                          >
                            {course.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <Input
                      label="Duration (min)"
                      name="duration"
                      type="number"
                      min="1"
                      value={quizForm.duration}
                      onChange={handleQuizChange}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Input
                      label="Quiz title"
                      name="title"
                      value={quizForm.title}
                      onChange={handleQuizChange}
                      placeholder="Deployment Readiness Quiz"
                    />
                    <div className="flex flex-col gap-2">
                      <label className="text-sm font-medium text-[var(--text-secondary)]">
                        Difficulty
                      </label>
                      <select
                        name="difficulty"
                        value={quizForm.difficulty}
                        onChange={handleQuizChange}
                        className={selectClassName}
                      >
                        {quizDifficultyOptions
                          .filter(
                            (option) =>
                              option.value !== "ALL"
                          )
                          .map((option) => (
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

                  <div className="space-y-4">
                    {quizForm.questions.map(
                      (question, index) => (
                        <div
                          key={`question-${index}`}
                          className="app-panel rounded-[28px] p-4"
                        >
                          <div className="mb-4 flex items-center justify-between gap-4">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--brand)]">
                              Question {index + 1}
                            </p>

                            {quizForm.questions.length >
                            2 ? (
                              <button
                                type="button"
                                onClick={() =>
                                  removeQuestion(index)
                                }
                                className="text-xs font-semibold uppercase tracking-[0.18em] text-rose-300"
                              >
                                Remove
                              </button>
                            ) : null}
                          </div>

                          <div className="space-y-4">
                            <Input
                              label="Prompt"
                              value={question.question}
                              onChange={(event) =>
                                handleQuestionChange(
                                  index,
                                  "question",
                                  event.target.value
                                )
                              }
                              placeholder="What is the safest way to ship this feature?"
                            />

                            <div className="grid gap-4 sm:grid-cols-2">
                              <Input
                                label="Option A"
                                value={question.optionA}
                                onChange={(event) =>
                                  handleQuestionChange(
                                    index,
                                    "optionA",
                                    event.target.value
                                  )
                                }
                              />
                              <Input
                                label="Option B"
                                value={question.optionB}
                                onChange={(event) =>
                                  handleQuestionChange(
                                    index,
                                    "optionB",
                                    event.target.value
                                  )
                                }
                              />
                              <Input
                                label="Option C"
                                value={question.optionC}
                                onChange={(event) =>
                                  handleQuestionChange(
                                    index,
                                    "optionC",
                                    event.target.value
                                  )
                                }
                              />
                              <Input
                                label="Option D"
                                value={question.optionD}
                                onChange={(event) =>
                                  handleQuestionChange(
                                    index,
                                    "optionD",
                                    event.target.value
                                  )
                                }
                              />
                            </div>

                            <div className="flex flex-col gap-2">
                              <label className="text-sm font-medium text-[var(--text-secondary)]">
                                Correct answer
                              </label>
                              <select
                                value={
                                  question.correctAnswer
                                }
                                onChange={(event) =>
                                  handleQuestionChange(
                                    index,
                                    "correctAnswer",
                                    event.target.value
                                  )
                                }
                                className={
                                  selectClassName
                                }
                              >
                                <option value="">
                                  Select the correct option
                                </option>
                                {[
                                  question.optionA,
                                  question.optionB,
                                  question.optionC,
                                  question.optionD,
                                ]
                                  .filter(Boolean)
                                  .map((option) => (
                                    <option
                                      key={`${index}-${option}`}
                                      value={option}
                                    >
                                      {option}
                                    </option>
                                  ))}
                              </select>
                            </div>
                          </div>
                        </div>
                      )
                    )}
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    disabled={
                      activeSubmit === "quiz"
                    }
                  >
                    <ClipboardList className="h-4 w-4" />
                    {activeSubmit === "quiz"
                      ? "Publishing quiz..."
                      : "Publish quiz"}
                  </Button>
                </form>
              ) : (
                <EmptyState
                  title="No course ready for quizzes"
                  description="Publish a course before creating the first assessment."
                />
              )}
            </SurfaceCard>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr,1fr]">
            <SurfaceCard>
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Course Portfolio
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Courses currently available in your operational scope.
                </p>
              </div>

              {managedCourses.length ? (
                <div className="space-y-3">
                  {managedCourses.slice(0, 6).map((course) => (
                    <div
                      key={course.id}
                      className="app-panel rounded-[24px] p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold">
                            {course.title}
                          </p>
                          <p className="mt-1 text-sm text-[var(--text-muted)]">
                            {course.category}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          <span>
                            {course.lessonsCount} lessons
                          </span>
                          <span>
                            {course.quizzesCount} quizzes
                          </span>
                          {course.teacher?.name ? (
                            <span>
                              {course.teacher.name}
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No managed courses yet"
                  description="Create your first course to populate the workspace."
                />
              )}
            </SurfaceCard>

            <SurfaceCard>
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Live Quiz Inventory
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Recently published quizzes with difficulty and owner metadata.
                </p>
              </div>

              {quizInventory.length ? (
                <div className="space-y-3">
                  {quizInventory.slice(0, 6).map((quiz) => (
                    <div
                      key={quiz.id}
                      className="app-panel rounded-[24px] p-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div>
                          <p className="font-semibold">
                            {quiz.title}
                          </p>
                          <p className="mt-1 text-sm text-[var(--text-muted)]">
                            {quiz.course?.title}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                          <span>
                            {quiz.difficulty}
                          </span>
                          <span>
                            {quiz.questionsCount} questions
                          </span>
                          <span>
                            {quiz.duration} min
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No quizzes published yet"
                  description="Publish the first quiz to activate live student alerts."
                />
              )}
            </SurfaceCard>
          </div>

          {user?.role === "ADMIN" ? (
            <SurfaceCard>
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Teacher Roster
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Track available teachers and the number of courses assigned to each one.
                </p>
              </div>

              {teacherRoster.length ? (
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                  {teacherRoster.map((teacher) => (
                    <div
                      key={teacher.id}
                      className="app-panel rounded-[24px] p-4"
                    >
                      <p className="font-semibold">
                        {teacher.name}
                      </p>
                      <p className="mt-2 text-sm text-[var(--text-muted)]">
                        {teacher.email}
                      </p>
                      <p className="mt-4 text-xs uppercase tracking-[0.18em] text-blue-200">
                        {teacher.coursesCount || 0} assigned courses
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No teachers yet"
                  description="Create a teacher from this workspace to build your roster."
                />
              )}
            </SurfaceCard>
          ) : null}
        </>
      )}
    </DashboardLayout>
  );
};

export default Management;
