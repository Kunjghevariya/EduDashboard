import SurfaceCard from "../common/SurfaceCard";
import {
  formatDate,
  formatRelativeTime,
} from "../../utils/formatDate";

const ActivityTimeline = ({
  items = [],
}) => {
  return (
    <SurfaceCard className="h-full">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h2 className="text-2xl font-bold">
          Recent Activity
        </h2>

        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-[var(--text-muted)]">
          Live feed
        </span>
      </div>

      {items.length ? (
        <div className="space-y-5">
          {items.map((activity) => (
            <div
              key={activity.id}
              className="flex gap-4 rounded-2xl border border-white/6 bg-white/[0.03] p-4"
            >
              <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-500/10 text-xs font-bold text-blue-200">
                {activity.score ?? "Go"}
              </div>

              <div className="min-w-0">
                <h3 className="font-semibold text-balance">
                  {activity.title}
                </h3>

                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {activity.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  <span>
                    {formatRelativeTime(
                      activity.createdAt
                    )}
                  </span>
                  <span className="h-1 w-1 rounded-full bg-[var(--text-muted)]" />
                  <span>
                    {formatDate(activity.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[24px] border border-dashed border-[color:var(--border)] px-5 py-10 text-center text-sm text-[var(--text-muted)]">
          Activity will appear here as learners complete lessons and quizzes.
        </div>
      )}
    </SurfaceCard>
  );
};

export default ActivityTimeline;
