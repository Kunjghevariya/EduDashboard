import { Doughnut } from "react-chartjs-2";
import SurfaceCard from "../common/SurfaceCard";

const PerformanceChart = ({
  completionRate = 0,
  completed = 0,
  pending = 0,
}) => {
  const data = {
    labels: [
      "Completed",
      "Pending",
    ],
    datasets: [
      {
        data: [completed, pending],
        backgroundColor: [
          "#8B5CF6",
          "rgba(148, 163, 184, 0.24)",
        ],
        borderWidth: 0,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        labels: {
          color: "#C2D2EB",
        },
      },
    },
  };

  return (
    <SurfaceCard className="h-full">
      <div className="mb-8 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">
            Completion Flow
          </h2>

          <p className="mt-2 text-sm leading-6 text-[var(--text-muted)]">
            Lessons completed versus remaining course work.
          </p>
        </div>

        <div className="rounded-2xl border border-violet-400/20 bg-violet-400/10 px-4 py-3 text-right">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-200">
            Completion
          </p>
          <p className="mt-1 text-2xl font-bold">
            {completionRate}%
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-sm">
        <Doughnut
          data={data}
          options={options}
        />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        <div className="app-panel rounded-2xl p-4">
          <p className="text-[var(--text-muted)]">
            Completed
          </p>
          <p className="mt-2 text-2xl font-bold">
            {completed}
          </p>
        </div>

        <div className="app-panel rounded-2xl p-4">
          <p className="text-[var(--text-muted)]">
            Pending
          </p>
          <p className="mt-2 text-2xl font-bold">
            {pending}
          </p>
        </div>
      </div>
    </SurfaceCard>
  );
};

export default PerformanceChart;
