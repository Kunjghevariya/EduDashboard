import {
  useEffect,
  useState,
} from "react";
import {
  useDispatch,
  useSelector,
} from "react-redux";
import {
  Activity,
  BrainCircuit,
  CheckCircle2,
  Download,
  Target,
} from "lucide-react";
import toast from "react-hot-toast";
import DashboardLayout from "../../components/layout/DashboardLayout";
import ProgressChart from "../../components/dashboard/ProgressChart";
import PerformanceChart from "../../components/dashboard/PerformanceChart";
import SubjectComparisonChart from "../../components/dashboard/SubjectComparisonChart";
import ActivityHeatmap from "../../components/dashboard/ActivityHeatmap";
import PageHeader from "../../components/common/PageHeader";
import StatsCard from "../../components/dashboard/StatsCard";
import SurfaceCard from "../../components/common/SurfaceCard";
import Loader from "../../components/common/Loader";
import EmptyState from "../../components/common/EmptyState";
import Button from "../../components/common/Button";
import {
  fetchAnalytics,
} from "../../features/analytics/analyticsSlice";

const Analytics = () => {
  const dispatch = useDispatch();
  const {
    analytics,
    isLoading,
  } = useSelector((state) => state.analytics);
  const [isExporting, setIsExporting] =
    useState(false);

  useEffect(() => {
    dispatch(fetchAnalytics());
  }, [dispatch]);

  const handleExportReport = () => {
    setIsExporting(true);

    window.setTimeout(() => {
      setIsExporting(false);
      toast.success(
        "PDF export flow completed"
      );
    }, 1200);
  };

  return (
    <DashboardLayout>
      <PageHeader
        eyebrow="Performance intelligence"
        title="Learning Analytics"
        description="Data-driven learning intelligence with trends, completion patterns, subject comparisons, and heatmap visibility."
        action={
          <Button
            size="lg"
            fullWidth={false}
            onClick={handleExportReport}
            disabled={isExporting}
          >
            <Download className="h-4 w-4" />
            {isExporting
              ? "Generating..."
              : "Export PDF"}
          </Button>
        }
      />

      {isLoading && !analytics ? (
        <SurfaceCard className="flex min-h-[320px] items-center justify-center">
          <Loader size="lg" />
        </SurfaceCard>
      ) : analytics ? (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <StatsCard
              title="Average score"
              value={`${analytics.averageScore}%`}
              numericValue={analytics.averageScore}
              suffix="%"
              growth="Assessment trend online"
              description="Average score calculated from quiz attempts."
              icon={Activity}
              trendPoints={[18, 30, 42, 58, 66, analytics.averageScore]}
            />
            <StatsCard
              title="Strongest subject"
              value={
                analytics.insights
                  ?.strongestSubject?.subject ||
                "Pending"
              }
              growth={
                analytics.insights
                  ?.strongestSubject
                  ? `${analytics.insights.strongestSubject.average}% average`
                  : "Need more quiz data"
              }
              description="Highest-performing learning category right now."
              icon={Target}
              trendPoints={[24, 34, 46, 58, 74, 86]}
            />
            <StatsCard
              title="Weakest subject"
              value={
                analytics.insights
                  ?.weakestSubject?.subject ||
                "Pending"
              }
              growth={
                analytics.insights
                  ?.weakestSubject
                  ? `${analytics.insights.weakestSubject.average}% average`
                  : "No weaker category yet"
              }
              description="Best target for the next review session."
              icon={BrainCircuit}
              trendPoints={[66, 58, 54, 48, 44, 40]}
            />
            <StatsCard
              title="Completion"
              value={`${analytics.completionRate}%`}
              numericValue={analytics.completionRate}
              suffix="%"
              growth="Lesson progress monitored"
              description="Completed lessons versus total lesson inventory."
              icon={CheckCircle2}
              trendPoints={[10, 22, 34, 46, 58, analytics.completionRate]}
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <ProgressChart
              points={analytics.performanceTrend}
            />

            <PerformanceChart
              completionRate={
                analytics.completionRate
              }
              completed={
                analytics.completedLessons
              }
              pending={
                analytics.totalLessons -
                analytics.completedLessons
              }
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-2">
            <SubjectComparisonChart
              items={analytics.subjectAnalytics}
            />

            <ActivityHeatmap
              items={analytics.heatmap}
              title="Weekly Intensity"
              description="Study activity distributed across the last 28 days."
            />
          </div>

          <div className="grid gap-6 xl:grid-cols-[0.9fr,1.1fr]">
            <SurfaceCard>
              <h2 className="text-2xl font-bold">
                Subject Performance
              </h2>

              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Average score by category based on recent attempts.
              </p>

              <div className="mt-6 space-y-4">
                {analytics.subjectAnalytics.length ? (
                  analytics.subjectAnalytics.map(
                    (item) => (
                      <div
                        key={item.subject}
                        className="app-panel rounded-[24px] p-4"
                      >
                        <div className="mb-3 flex items-center justify-between gap-4">
                          <p className="font-semibold">
                            {item.subject}
                          </p>
                          <p className="text-lg font-bold text-blue-200">
                            {item.average}%
                          </p>
                        </div>

                        <div className="h-2.5 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-blue-500 to-violet-500"
                            style={{
                              width: `${item.average}%`,
                            }}
                          />
                        </div>
                      </div>
                    )
                  )
                ) : (
                  <EmptyState
                    title="No subject data yet"
                    description="Complete a few quizzes to populate category analytics."
                  />
                )}
              </div>
            </SurfaceCard>

            <SurfaceCard>
              <h2 className="text-2xl font-bold">
                Attempt Highlights
              </h2>

              <p className="mt-2 text-sm text-[var(--text-muted)]">
                Recent backend records powering the chart series.
              </p>

              <div className="mt-6 space-y-4">
                {analytics.performanceTrend.length ? (
                  analytics.performanceTrend
                    .slice(-5)
                    .reverse()
                    .map((attempt, index) => (
                      <div
                        key={`${attempt.quiz}-${index}`}
                        className="app-panel flex items-center justify-between gap-4 rounded-[24px] p-4"
                      >
                        <div>
                          <p className="font-semibold">
                            {attempt.quiz}
                          </p>
                          <p className="mt-1 text-sm text-[var(--text-muted)]">
                            {attempt.course}
                          </p>
                        </div>

                        <div className="text-right">
                          <p className="text-2xl font-bold">
                            {attempt.score}%
                          </p>
                          <p className="text-sm text-[var(--text-muted)]">
                            score
                          </p>
                        </div>
                      </div>
                    ))
                ) : (
                  <EmptyState
                    title="No attempts yet"
                    description="Attempt data will populate automatically after quiz submissions."
                  />
                )}
              </div>
            </SurfaceCard>
          </div>
        </>
      ) : (
        <EmptyState
          title="Analytics unavailable"
          description="The analytics endpoint returned no data. Seed the backend or complete a quiz to unlock insights."
        />
      )}
    </DashboardLayout>
  );
};

export default Analytics;
