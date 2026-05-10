import { Bar } from "react-chartjs-2";
import SurfaceCard from "../common/SurfaceCard";

const SubjectComparisonChart = ({
  items = [],
}) => {
  const labels = items.map((item) => item.subject);
  const values = items.map((item) => item.average);

  const data = {
    labels,
    datasets: [
      {
        label: "Average Score",
        data: values,
        backgroundColor: [
          "#3B82F6",
          "#6366F1",
          "#8B5CF6",
          "#A855F7",
          "#C084FC",
        ],
        borderRadius: 14,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(148, 163, 184, 0.12)",
        },
        ticks: {
          color: "#94A3B8",
        },
      },
      y: {
        beginAtZero: true,
        max: 100,
        grid: {
          color: "rgba(148, 163, 184, 0.12)",
        },
        ticks: {
          color: "#94A3B8",
        },
      },
    },
  };

  return (
    <SurfaceCard className="h-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">
          Subject Comparison
        </h2>
        <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
          Compare performance across tracked learning categories.
        </p>
      </div>

      {items.length ? (
        <Bar
          data={data}
          options={options}
        />
      ) : (
        <div className="rounded-[24px] border border-dashed border-[color:var(--border)] px-4 py-10 text-center text-sm text-[var(--text-muted)]">
          Complete more quizzes to unlock subject comparison analytics.
        </div>
      )}
    </SurfaceCard>
  );
};

export default SubjectComparisonChart;
