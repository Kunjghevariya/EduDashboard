import {
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  Bell,
  BrainCircuit,
  BookOpen,
  CheckCheck,
  Trophy,
} from "lucide-react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Button from "../../components/common/Button";
import EmptyState from "../../components/common/EmptyState";
import ActivityTimeline from "../../components/dashboard/ActivityTimeline";
import {
  fetchAnalyticsOverview,
  markNotificationsRead,
} from "../../features/analytics/analyticsSlice";
import { formatDate, formatRelativeTime } from "../../utils/formatDate";

const iconMap = {
  quiz: BookOpen,
  insight: BrainCircuit,
  achievement: Trophy,
  activity: Bell,
  live: Bell,
};

const filters = [
  "all",
  "unread",
  "quiz",
  "insight",
  "achievement",
  "activity",
  "live",
];

const Notifications = () => {
  const dispatch = useDispatch();
  const [activeFilter, setActiveFilter] =
    useState("all");
  const { overview, notifications } = useSelector(
    (state) => state.analytics
  );

  useEffect(() => {
    if (!overview) {
      dispatch(fetchAnalyticsOverview());
    }
  }, [dispatch, overview]);

  const filteredNotifications = useMemo(() => {
    if (activeFilter === "all") {
      return notifications;
    }

    if (activeFilter === "unread") {
      return notifications.filter(
        (notification) => notification.unread
      );
    }

    return notifications.filter(
      (notification) =>
        notification.type === activeFilter
    );
  }, [activeFilter, notifications]);

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Realtime updates"
        title="Notifications"
        description="Quiz alerts, course updates, and achievement unlocks collected into a focused notification workspace."
        action={
          <Button
            variant="secondary"
            size="lg"
            fullWidth={false}
            onClick={() =>
              dispatch(markNotificationsRead())
            }
          >
            <CheckCheck className="h-4 w-4" />
            Mark all read
          </Button>
        }
      />

      <SurfaceCard>
        <div className="flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() =>
                setActiveFilter(filter)
              }
              className={`rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-[0.16em] transition ${
                activeFilter === filter
                  ? "bg-gradient-to-r from-blue-500 to-violet-500 text-white"
                  : "border border-white/10 bg-white/5 text-[var(--text-muted)]"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </SurfaceCard>

      <div className="grid gap-6 xl:grid-cols-[1.1fr,0.9fr]">
        <SurfaceCard>
          <div className="mb-6">
            <h2 className="text-2xl font-bold">
              Notification Feed
            </h2>
            <p className="mt-2 text-sm text-[var(--text-muted)]">
              Alerts are prioritized for study momentum, upcoming quizzes, and progress signals.
            </p>
          </div>

          {filteredNotifications.length ? (
            <div className="space-y-4">
              {filteredNotifications.map(
                (notification) => {
                  const Icon =
                    iconMap[notification.type] ||
                    Bell;

                  return (
                    <div
                      key={notification.id}
                      className={`app-panel rounded-[26px] p-4 ${
                        notification.unread
                          ? "ring-1 ring-blue-500/25"
                          : ""
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200">
                          <Icon className="h-5 w-5" />
                        </div>

                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-3">
                            <p className="font-semibold">
                              {notification.title}
                            </p>
                            {notification.unread ? (
                              <span className="rounded-full bg-blue-500/14 px-2 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-blue-200">
                                New
                              </span>
                            ) : null}
                          </div>

                          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                            {notification.message}
                          </p>

                          <div className="mt-3 flex flex-wrap gap-3 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
                            <span>
                              {formatRelativeTime(
                                notification.timestamp
                              )}
                            </span>
                            <span>
                              {formatDate(
                                notification.timestamp
                              )}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                }
              )}
            </div>
          ) : (
            <EmptyState
              title="No notifications found"
              description="Try a different filter or keep learning to generate more updates."
            />
          )}
        </SurfaceCard>

        <ActivityTimeline
          items={overview?.recentActivity}
        />
      </div>
    </DashboardLayout>
  );
};

export default Notifications;
