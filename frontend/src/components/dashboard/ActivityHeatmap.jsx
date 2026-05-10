import SurfaceCard from "../common/SurfaceCard";
import { formatDate } from "../../utils/formatDate";

const intensityClasses = [
  "bg-white/5",
  "bg-blue-500/20",
  "bg-blue-500/40",
  "bg-violet-500/55",
  "bg-violet-500/80",
];

const ActivityHeatmap = ({
  items = [],
  title = "Learning Heatmap",
  description = "Daily learning activity across the last four weeks.",
}) => {
  return (
    <SurfaceCard>
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          {title}
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
          {description}
        </p>
      </div>

      {items.length ? (
        <>
          <div className="grid grid-cols-7 gap-2 sm:grid-cols-14">
            {items.map((item) => (
              <div
                key={item.date}
                title={`${formatDate(item.date)} • ${item.value} activities`}
                className={`aspect-square rounded-xl border border-white/6 ${intensityClasses[item.intensity]}`}
              />
            ))}
          </div>

          <div className="mt-5 flex items-center justify-between gap-3 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span>Less active</span>
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3, 4].map((level) => (
                <span
                  key={level}
                  className={`h-3 w-3 rounded-full ${intensityClasses[level]}`}
                />
              ))}
            </div>
            <span>More active</span>
          </div>
        </>
      ) : (
        <div className="rounded-[24px] border border-dashed border-[color:var(--border)] px-4 py-10 text-center text-sm text-[var(--text-muted)]">
          Activity will appear here once the learner completes lessons and quizzes.
        </div>
      )}
    </SurfaceCard>
  );
};

export default ActivityHeatmap;
