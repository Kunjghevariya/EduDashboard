import {
  useEffect,
  useState,
} from "react";
import {
  AnimatePresence,
  motion,
} from "framer-motion";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { useParams } from "react-router-dom";
import { Flag } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import QuizTimer from "../../components/quiz/QuizTimer";
import QuizQuestion from "../../components/quiz/QuizQuestion";
import QuizResult from "../../components/quiz/QuizResult";
import {
  fetchQuizById,
  resetQuizState,
  submitQuizAnswers,
} from "../../features/quizzes/quizSlice";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";

const QuizPage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const {
    currentQuiz,
    result,
    isLoading,
  } = useSelector((state) => state.quiz);
  const [currentIndex, setCurrentIndex] =
    useState(0);
  const [answers, setAnswers] = useState([]);
  const [flaggedQuestions, setFlaggedQuestions] =
    useState([]);
  const [showSubmitModal, setShowSubmitModal] =
    useState(false);

  useEffect(() => {
    dispatch(fetchQuizById(id));

    return () => {
      dispatch(resetQuizState());
    };
  }, [dispatch, id]);

  if (isLoading && !currentQuiz) {
    return (
      <DashboardLayout>
        <SurfaceCard className="flex min-h-[320px] items-center justify-center">
          <Loader size="lg" />
        </SurfaceCard>
      </DashboardLayout>
    );
  }

  if (!currentQuiz) {
    return (
      <DashboardLayout>
        <EmptyState
          title="Quiz unavailable"
          description="This assessment could not be loaded from the backend."
        />
      </DashboardLayout>
    );
  }

  const questions =
    currentQuiz.questions || [];

  if (!questions.length) {
    return (
      <DashboardLayout>
        <EmptyState
          title="No questions available"
          description="This quiz exists, but no questions are attached to it in the backend yet."
        />
      </DashboardLayout>
    );
  }

  const currentQuestion =
    questions[currentIndex];
  const selectedCount =
    answers.filter(Boolean).length;

  const handleSelectAnswer = (answer) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentIndex] = {
      questionId: currentQuestion.id,
      answer,
    };

    setAnswers(updatedAnswers);
  };

  const handleSubmitQuiz = () => {
    if (!questions.length) {
      return;
    }

    setShowSubmitModal(false);
    dispatch(
      submitQuizAnswers({
        quizId: id,
        answers: answers.filter(Boolean),
      })
    );
  };

  const toggleFlag = () => {
    setFlaggedQuestions((current) =>
      current.includes(currentIndex)
        ? current.filter(
            (index) => index !== currentIndex
          )
        : [...current, currentIndex]
    );
  };

  if (result) {
    return (
      <DashboardLayout>
        <QuizResult
          score={result.score}
          total={result.totalQuestions}
        />
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Assessment mode"
        title={currentQuiz.title}
        description={`${currentQuiz.course?.title || "Course assessment"} • ${currentQuiz.difficulty?.toLowerCase().replace("_", " ") || "assessment"} • Question ${currentIndex + 1} of ${questions.length}`}
      />

      <div className="grid gap-6 xl:grid-cols-[0.3fr,1fr]">
        <SurfaceCard className="h-fit">
          <div className="mb-6 flex items-center justify-center">
            <QuizTimer
              duration={currentQuiz.duration}
              onComplete={handleSubmitQuiz}
            />
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Answered
              </p>
              <p className="mt-2 text-2xl font-bold">
                {selectedCount}/{questions.length}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
              <p className="text-sm text-[var(--text-muted)]">
                Flagged
              </p>
              <p className="mt-2 text-2xl font-bold">
                {flaggedQuestions.length}
              </p>
            </div>

            <div className="grid grid-cols-4 gap-2 sm:grid-cols-6 xl:grid-cols-4">
              {questions.map((question, index) => (
                <button
                  key={question.id}
                  onClick={() =>
                    setCurrentIndex(index)
                  }
                  className={`rounded-2xl px-3 py-3 text-sm font-semibold transition ${
                    currentIndex === index
                      ? "bg-blue-500/18 text-blue-100 ring-1 ring-blue-500/25"
                      : flaggedQuestions.includes(index)
                        ? "bg-amber-400/14 text-amber-200"
                      : answers[index]
                        ? "bg-emerald-400/12 text-emerald-200"
                        : "bg-white/5 text-[var(--text-muted)]"
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
          </div>
        </SurfaceCard>

        <div className="space-y-6">
          <div className="h-3 overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
              style={{
                width: `${((currentIndex + 1) / questions.length) * 100}%`,
              }}
            />
          </div>

          <QuizQuestion
            question={currentQuestion}
            selectedAnswer={
              answers[currentIndex]?.answer
            }
            onSelect={handleSelectAnswer}
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap gap-3">
              <Button
                variant={
                  flaggedQuestions.includes(
                    currentIndex
                  )
                    ? "primary"
                    : "secondary"
                }
                size="lg"
                fullWidth={false}
                onClick={toggleFlag}
              >
                <Flag className="h-4 w-4" />
                {flaggedQuestions.includes(
                  currentIndex
                )
                  ? "Flagged"
                  : "Flag question"}
              </Button>

              <Button
                variant="secondary"
                size="lg"
                fullWidth={false}
                disabled={currentIndex === 0}
                onClick={() =>
                  setCurrentIndex(
                    currentIndex - 1
                  )
                }
              >
                Previous
              </Button>
            </div>

            {currentIndex ===
            questions.length - 1 ? (
              <Button
                size="lg"
                fullWidth={false}
                onClick={() =>
                  setShowSubmitModal(true)
                }
                disabled={isLoading}
              >
                Submit quiz
              </Button>
            ) : (
              <Button
                size="lg"
                fullWidth={false}
                onClick={() =>
                  setCurrentIndex(
                    currentIndex + 1
                  )
                }
              >
                Next question
              </Button>
            )}
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showSubmitModal ? (
          <motion.div
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 px-4"
          >
            <motion.div
              initial={{
                opacity: 0,
                y: 18,
                scale: 0.98,
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                y: 12,
                scale: 0.98,
              }}
              className="app-surface-strong glass-outline w-full max-w-xl rounded-[30px] p-6"
            >
              <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[var(--brand)]">
                Confirm submission
              </p>
              <h3 className="mt-3 text-3xl font-bold">
                Ready to submit your quiz?
              </h3>
              <p className="mt-3 text-sm leading-7 text-[var(--text-muted)]">
                You have answered {selectedCount} of {questions.length} questions and flagged {flaggedQuestions.length} for review.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="app-panel rounded-2xl p-4 text-center">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Attempted
                  </p>
                  <p className="mt-2 text-2xl font-bold">
                    {selectedCount}
                  </p>
                </div>
                <div className="app-panel rounded-2xl p-4 text-center">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Unanswered
                  </p>
                  <p className="mt-2 text-2xl font-bold">
                    {questions.length -
                      selectedCount}
                  </p>
                </div>
                <div className="app-panel rounded-2xl p-4 text-center">
                  <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    Flagged
                  </p>
                  <p className="mt-2 text-2xl font-bold">
                    {flaggedQuestions.length}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
                <Button
                  variant="secondary"
                  size="lg"
                  fullWidth={false}
                  onClick={() =>
                    setShowSubmitModal(false)
                  }
                >
                  Continue reviewing
                </Button>
                <Button
                  size="lg"
                  fullWidth={false}
                  onClick={handleSubmitQuiz}
                >
                  Confirm submit
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </DashboardLayout>
  );
};

export default QuizPage;
