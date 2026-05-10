import { useEffect } from "react";
import {
  Award,
  Bell,
  Flame,
  GraduationCap,
  Mail,
} from "lucide-react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { Link } from "react-router-dom";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Button from "../../components/common/Button";
import ActivityHeatmap from "../../components/dashboard/ActivityHeatmap";
import StatsCard from "../../components/dashboard/StatsCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import { fetchAnalyticsOverview } from "../../features/analytics/analyticsSlice";

const Profile = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.auth);
  const {
    overview,
    isOverviewLoading,
  } = useSelector((state) => state.analytics);

  useEffect(() => {
    if (!overview) {
      dispatch(fetchAnalyticsOverview());
    }
  }, [dispatch, overview]);

  const summary = overview?.summary || {};
  const achievements =
    overview?.achievements || [];

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Learner identity"
        title="Profile"
        description="Your personal learning identity, achievements, streaks, and engagement history in one premium workspace."
      />

      {!overview && isOverviewLoading ? (
        <SurfaceCard className="flex min-h-[320px] items-center justify-center">
          <Loader size="lg" />
        </SurfaceCard>
      ) : (
        <>
          <div className="grid gap-6 xl:grid-cols-[0.95fr,1.05fr]">
            <SurfaceCard
              strong
              className="app-hero-gradient overflow-hidden"
            >
              <div className="grid gap-6 lg:grid-cols-[0.62fr,0.38fr]">
                <div className="space-y-5">
                  <div className="flex items-center gap-4">
                    <div className="flex h-20 w-20 items-center justify-center rounded-[28px] bg-gradient-to-br from-blue-400 to-violet-400 text-2xl font-bold text-slate-950">
                      {user?.name
                        ?.split(" ")
                        .map((part) => part[0])
                        .join("")
                        .slice(0, 2)
                        .toUpperCase() || "ST"}
                    </div>

                    <div>
                      <h2 className="text-3xl font-bold">
                        {user?.name || "Student User"}
                      </h2>
                      <p className="mt-2 text-sm text-[var(--text-secondary)]">
                        {user?.role || "STUDENT"}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="app-panel rounded-[24px] p-4">
                      <div className="mb-3 flex items-center gap-2 text-[var(--text-secondary)]">
                        <Mail className="h-4 w-4" />
                        Email
                      </div>
                      <p className="text-sm text-[var(--text-muted)]">
                        {user?.email || "student@example.com"}
                      </p>
                    </div>

                    <div className="app-panel rounded-[24px] p-4">
                      <div className="mb-3 flex items-center gap-2 text-[var(--text-secondary)]">
                        <Flame className="h-4 w-4" />
                        Current streak
                      </div>
                      <p className="text-sm text-[var(--text-muted)]">
                        {summary.currentStreak || 0} active days
                      </p>
                    </div>
                  </div>
                </div>

                <div className="app-panel rounded-[28px] p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[var(--brand)]">
                    Profile snapshot
                  </p>
                  <div className="mt-5 space-y-4">
                    <div>
                      <p className="text-sm text-[var(--text-muted)]">
                        Strongest subject
                      </p>
                      <p className="mt-2 text-xl font-semibold">
                        {summary.strongestSubject?.subject || "Pending"}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-[var(--text-muted)]">
                        Completion
                      </p>
                      <p className="mt-2 text-xl font-semibold">
                        {summary.completionRate || 0}%
                      </p>
                    </div>

                    <Button
                      as={Link}
                      to="/notifications"
                      variant="secondary"
                      size="md"
                      fullWidth={false}
                    >
                      <Bell className="h-4 w-4" />
                      Open notifications
                    </Button>
                  </div>
                </div>
              </div>
            </SurfaceCard>

            <div className="grid gap-4 sm:grid-cols-2">
              <StatsCard
                title="Attempts"
                value={summary.totalAttempts || 0}
                numericValue={summary.totalAttempts || 0}
                growth="Assessment history synced"
                description="Quiz attempts contributing to your analytics profile."
                icon={GraduationCap}
                trendPoints={[10, 18, 30, 38, 50, 62]}
              />
              <StatsCard
                title="Average score"
                value={`${summary.averageScore || 0}%`}
                numericValue={summary.averageScore || 0}
                suffix="%"
                growth="Performance tracked in real time"
                description="Average scoring signal across quiz activity."
                icon={Award}
                trendPoints={[14, 22, 30, 48, 58, summary.averageScore || 0]}
              />
              <StatsCard
                title="Learning hours"
                value={summary.learningHours || 0}
                numericValue={summary.learningHours || 0}
                decimals={1}
                growth="Engagement estimate active"
                description="Estimated hours generated from lessons and assessments."
                icon={Flame}
                trendPoints={[6, 16, 20, 28, 32, 42]}
              />
              <StatsCard
                title="Lessons completed"
                value={summary.completedLessons || 0}
                numericValue={summary.completedLessons || 0}
                growth="Progress milestones recorded"
                description="Lessons marked complete across your course portfolio."
                icon={Mail}
                trendPoints={[12, 18, 24, 30, 42, 54]}
              />
            </div>
          </div>

          <div className="grid gap-6 xl:grid-cols-[1fr,1fr]">
            <SurfaceCard>
              <div className="mb-6">
                <h2 className="text-2xl font-bold">
                  Achievements
                </h2>
                <p className="mt-2 text-sm text-[var(--text-muted)]">
                  Badges and milestones designed to keep the platform feeling alive and rewarding.
                </p>
              </div>

              {achievements.length ? (
                <div className="grid gap-4 sm:grid-cols-2">
                  {achievements.map((achievement) => (
                    <div
                      key={achievement.id}
                      className="app-panel rounded-[24px] p-4"
                    >
                      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-violet-500/20 text-blue-200">
                        <Award className="h-5 w-5" />
                      </div>
                      <p className="text-lg font-semibold">
                        {achievement.title}
                      </p>
                      <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
                        {achievement.description}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState
                  title="No achievements yet"
                  description="Continue learning to unlock badges and milestones."
                />
              )}
            </SurfaceCard>

            <ActivityHeatmap
              items={overview?.heatmap}
              title="Engagement Heatmap"
              description="A profile-level view of when you are most active across the last 28 days."
            />
          </div>
        </>
      )}
    </DashboardLayout>
  );
};

export default Profile;
