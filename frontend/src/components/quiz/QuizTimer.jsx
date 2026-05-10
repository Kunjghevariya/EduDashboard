import {
  useEffect,
  useEffectEvent,
  useState,
} from "react";

const QuizTimer = ({
  duration,
  onComplete,
}) => {
  const totalSeconds = duration * 60;
  const [timeLeft, setTimeLeft] =
    useState(totalSeconds);
  const triggerCompletion =
    useEffectEvent(onComplete);

  useEffect(() => {
    if (timeLeft <= 0) {
      triggerCompletion();
      return undefined;
    }

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => window.clearInterval(timer);
  }, [timeLeft]);

  const minutes = Math.floor(
    timeLeft / 60
  );
  const seconds = timeLeft % 60;
  const progress = totalSeconds
    ? timeLeft / totalSeconds
    : 0;
  const circumference =
    2 * Math.PI * 42;
  const progressStroke =
    circumference - progress * circumference;
  const strokeColor =
    timeLeft <= 60
      ? "#EF4444"
      : timeLeft <= 180
        ? "#F59E0B"
        : "#3B82F6";

  return (
    <div
      className={`relative flex h-28 w-28 items-center justify-center ${
        timeLeft <= 60
          ? "animate-pulse-soft"
          : ""
      }`}
    >
      <svg
        viewBox="0 0 100 100"
        className="absolute inset-0 h-full w-full -rotate-90"
      >
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke="rgba(255,255,255,0.08)"
          strokeWidth="8"
        />
        <circle
          cx="50"
          cy="50"
          r="42"
          fill="none"
          stroke={strokeColor}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={progressStroke}
          strokeLinecap="round"
        />
      </svg>

      <div className="app-panel glass-outline flex h-[88px] w-[88px] flex-col items-center justify-center rounded-full text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--text-muted)]">
          Timer
        </span>
        <span className="mt-1 text-xl font-bold">
          {minutes}:
          {seconds < 10
            ? `0${seconds}`
            : seconds}
        </span>
      </div>
    </div>
  );
};

export default QuizTimer;
