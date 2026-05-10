import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "../common/Button";
import SurfaceCard from "../common/SurfaceCard";

const QuizResult = ({
  score,
  total,
}) => {
  const percentage = Math.round(
    (score / total) * 100
  );
  const insight =
    percentage >= 85
      ? "Excellent performance. Your strongest signals suggest strong concept retention."
      : percentage >= 60
        ? "Solid result. Review the weaker questions once more to push your average higher."
        : "You have a clear improvement opportunity. Revisit the lesson flow and retry when ready.";

  return (
    <SurfaceCard
      strong
      className="mx-auto max-w-3xl text-center"
    >
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">
        Assessment complete
      </p>

      <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
        Quiz submitted successfully
      </h1>

      <motion.div
        initial={{
          scale: 0.7,
          opacity: 0,
        }}
        animate={{
          scale: 1,
          opacity: 1,
        }}
        className="mx-auto mt-10 flex h-44 w-44 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-5xl font-bold text-white"
      >
        {percentage}%
      </motion.div>

      <p className="mt-8 text-lg text-[var(--text-secondary)] sm:text-2xl">
        You scored {score} out of {total}
      </p>

      <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
        {insight}
      </p>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
        <Button
          as={Link}
          to="/analytics"
          size="lg"
          fullWidth={false}
        >
          Review analytics
        </Button>

        <Button
          as={Link}
          to="/dashboard"
          variant="secondary"
          size="lg"
          fullWidth={false}
        >
          Return to dashboard
        </Button>
      </div>
    </SurfaceCard>
  );
};

export default QuizResult;
