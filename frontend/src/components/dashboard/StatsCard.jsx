import {
  useEffect,
  useMemo,
  useState,
} from "react";
import { ArrowUpRight } from "lucide-react";
import SurfaceCard from "../common/SurfaceCard";

const formatAnimatedValue = ({
  amount,
  prefix = "",
  suffix = "",
  decimals = 0,
}) =>
  `${prefix}${amount.toFixed(decimals)}${suffix}`;

const StatsCard = ({
  title,
  value,
  numericValue,
  icon,
  growth,
  description,
  trendPoints = [20, 42, 30, 56, 48, 68],
  prefix = "",
  suffix = "",
  decimals = 0,
}) => {
  const Icon = icon;
  const [displayValue, setDisplayValue] =
    useState(numericValue ?? null);
  const animatedTarget = useMemo(() => {
    if (typeof numericValue === "number") {
      return numericValue;
    }

    if (typeof value === "number") {
      return value;
    }

    return null;
  }, [numericValue, value]);

  useEffect(() => {
    if (animatedTarget === null) {
      return undefined;
    }

    const duration = 650;
    const startedAt = performance.now();

    const tick = (timestamp) => {
      const progress = Math.min(
        (timestamp - startedAt) / duration,
        1
      );
      const nextValue =
        animatedTarget * progress;

      setDisplayValue(nextValue);

      if (progress < 1) {
        window.requestAnimationFrame(tick);
      }
    };

    const frame = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [animatedTarget]);

  const sparklinePoints = trendPoints
    .map((point, index) => {
      const x =
        (index / (trendPoints.length - 1 || 1)) * 100;
      const y = 100 - point;

      return `${x},${y}`;
    })
    .join(" ");
  const gradientId = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-");

  return (
    <SurfaceCard className="relative overflow-hidden">
      <div className="absolute right-0 top-0 h-28 w-28 rounded-full bg-blue-500/12 blur-3xl" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-sm text-[var(--text-muted)]">
            {title}
          </p>

          <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
            {animatedTarget !== null &&
            displayValue !== null
              ? formatAnimatedValue({
                  amount: displayValue,
                  prefix,
                  suffix,
                  decimals,
                })
              : value}
          </h2>

          <p className="mt-3 flex items-center gap-2 text-sm text-emerald-300">
            <ArrowUpRight className="h-4 w-4" />
            {growth}
          </p>

          {description ? (
            <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
              {description}
            </p>
          ) : null}
        </div>

        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200">
          <Icon className="h-6 w-6" />
        </div>
      </div>

      <svg
        viewBox="0 0 100 100"
        className="mt-6 h-14 w-full opacity-80"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient
            id={`gradient-${gradientId}`}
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

        <polyline
          fill="none"
          stroke={`url(#gradient-${gradientId})`}
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={sparklinePoints}
        />
      </svg>
    </SurfaceCard>
  );
};

export default StatsCard;
