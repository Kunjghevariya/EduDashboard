import {
  Bell,
  BookOpen,
  ChartNoAxesColumn,
  Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { formatRelativeTime } from "../../utils/formatDate";

const iconMap = {
  quiz: BookOpen,
  activity: Bell,
  insight: ChartNoAxesColumn,
  achievement: Trophy,
  live: Bell,
};

const NotificationPanel = ({
  notifications = [],
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10,
        scale: 0.98,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: 8,
        scale: 0.98,
      }}
      className="app-surface-strong glass-outline absolute right-0 top-[calc(100%+0.75rem)] z-50 w-[min(26rem,calc(100vw-1rem))] rounded-[28px] p-4"
    >
      <div className="mb-4 flex items-center justify-between gap-3 px-1">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
            Notifications
          </p>
          <p className="mt-1 text-sm text-[var(--text-muted)]">
            Live updates, alerts, and achievements
          </p>
        </div>

        <Link
          to="/notifications"
          className="text-sm font-semibold text-blue-300"
        >
          View all
        </Link>
      </div>

      <div className="space-y-3">
        {notifications.length ? (
          notifications.map((notification) => {
            const Icon =
              iconMap[notification.type] || Bell;

            return (
              <Link
                key={notification.id}
                to={
                  notification.link ||
                  "/notifications"
                }
                className="app-panel flex items-start gap-3 rounded-[22px] p-3 transition hover:bg-white/[0.08]"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-blue-500/12 text-blue-200">
                  <Icon className="h-4.5 w-4.5" />
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-balance">
                      {notification.title}
                    </p>
                    {notification.unread ? (
                      <span className="animate-pulse-soft h-2 w-2 rounded-full bg-blue-400" />
                    ) : null}
                  </div>

                  <p className="mt-1 text-sm leading-6 text-[var(--text-muted)]">
                    {notification.message}
                  </p>

                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                    {formatRelativeTime(
                      notification.timestamp
                    )}
                  </p>
                </div>
              </Link>
            );
          })
        ) : (
          <div className="rounded-[22px] border border-dashed border-[color:var(--border)] px-4 py-8 text-center text-sm text-[var(--text-muted)]">
            No alerts yet. Activity and quiz updates will show here automatically.
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default NotificationPanel;
