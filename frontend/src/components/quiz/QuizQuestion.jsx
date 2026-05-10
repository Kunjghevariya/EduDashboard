import SurfaceCard from "../common/SurfaceCard";

const QuizQuestion = ({
  question,
  selectedAnswer,
  onSelect,
}) => {
  const options = [
    question.optionA,
    question.optionB,
    question.optionC,
    question.optionD,
  ];

  return (
    <SurfaceCard strong>
      <h2 className="text-2xl font-bold text-balance sm:text-3xl">
        {question.question}
      </h2>

      <div className="mt-8 grid gap-4">
        {options.map((option, index) => (
          <button
            key={option}
            onClick={() => onSelect(option)}
            className={`rounded-[24px] border p-4 text-left transition sm:p-5 ${
              selectedAnswer === option
                ? "border-blue-500/50 bg-blue-500/12 ring-1 ring-blue-500/25"
                : "border-white/8 bg-white/[0.03] hover:border-blue-500/20 hover:bg-white/[0.06]"
            }`}
          >
            <div className="flex items-start gap-4">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-white/6 text-sm font-semibold text-[var(--text-secondary)]">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="text-sm leading-6 sm:text-base">
                {option}
              </span>
            </div>
          </button>
        ))}
      </div>
    </SurfaceCard>
  );
};

export default QuizQuestion;
