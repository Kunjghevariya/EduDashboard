import { useEffect } from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import { Trophy } from "lucide-react";
import DashboardLayout from "../../components/layout/DashboardLayout";
import PageHeader from "../../components/common/PageHeader";
import SurfaceCard from "../../components/common/SurfaceCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import {
  fetchLeaderboard,
} from "../../features/analytics/analyticsSlice";
import { formatDate } from "../../utils/formatDate";

const Leaderboard = () => {
  const dispatch = useDispatch();
  const {
    leaderboard,
    isLeaderboardLoading,
  } = useSelector((state) => state.analytics);

  useEffect(() => {
    dispatch(fetchLeaderboard());
  }, [dispatch]);

  const topLearner = leaderboard[0];

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Competitive view"
        title="Leaderboard"
        description="Rankings are now computed from the backend using actual student quiz attempts, average scores, and submission volume."
      />

      {isLeaderboardLoading ? (
        <SurfaceCard className="flex min-h-[320px] items-center justify-center">
          <Loader size="lg" />
        </SurfaceCard>
      ) : leaderboard.length ? (
        <>
          {topLearner ? (
            <SurfaceCard
              strong
              className="app-grid overflow-hidden"
            >
              <div className="grid gap-6 xl:grid-cols-[1.15fr,0.85fr]">
                <div>
                  <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-[22px] bg-gradient-to-br from-blue-400/25 to-violet-400/20 text-blue-100">
                    <Trophy className="h-7 w-7" />
                  </div>

                  <h2 className="text-3xl font-bold text-balance sm:text-4xl">
                    {topLearner.name} leads the board with a {topLearner.averageScore}% average score.
                  </h2>

                  <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--text-muted)] sm:text-base">
                    This ranking updates automatically as the backend records new quiz attempts and recalculates learner averages.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3 xl:grid-cols-1">
                  <div className="app-panel rounded-2xl p-4">
                    <p className="text-sm text-[var(--text-muted)]">
                      Attempts
                    </p>
                    <p className="mt-2 text-2xl font-bold">
                      {topLearner.totalAttempts}
                    </p>
                  </div>

                  <div className="app-panel rounded-2xl p-4">
                    <p className="text-sm text-[var(--text-muted)]">
                      Best score
                    </p>
                    <p className="mt-2 text-2xl font-bold">
                      {topLearner.bestScore}%
                    </p>
                  </div>

                  <div className="app-panel rounded-2xl p-4">
                    <p className="text-sm text-[var(--text-muted)]">
                      Joined
                    </p>
                    <p className="mt-2 text-2xl font-bold">
                      {formatDate(
                        topLearner.joinedAt,
                        {
                          month: "short",
                          day: "numeric",
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>
            </SurfaceCard>
          ) : null}

          <SurfaceCard>
            <div className="space-y-4">
              {leaderboard.map((student, index) => (
                <div
                  key={student.id}
                  className="app-panel flex flex-col gap-4 rounded-[28px] p-5 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 items-center justify-center rounded-[22px] bg-gradient-to-br from-blue-400 to-violet-400 text-lg font-bold text-slate-950">
                      {index + 1}
                    </div>

                    <div>
                      <p className="text-xl font-bold">
                        {student.name}
                      </p>
                      <p className="mt-1 text-sm text-[var(--text-muted)]">
                        {student.totalAttempts} attempts • joined{" "}
                        {formatDate(student.joinedAt)}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 sm:min-w-[280px]">
                    <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Average
                      </p>
                      <p className="mt-2 text-2xl font-bold">
                        {student.averageScore}%
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/8 bg-white/[0.04] p-4 text-center">
                      <p className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Best
                      </p>
                      <p className="mt-2 text-2xl font-bold">
                        {student.bestScore}%
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>
        </>
      ) : (
        <EmptyState
          title="Leaderboard is empty"
          description="Students need to submit quizzes before rankings can be calculated."
        />
      )}
    </DashboardLayout>
  );
};

export default Leaderboard;
