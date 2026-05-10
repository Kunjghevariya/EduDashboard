import { Line } from "react-chartjs-2";
import SurfaceCard from "../common/SurfaceCard";
import { formatDate } from "../../utils/formatDate";

const ProgressChart = ({
  points = [],
}) => {
  const chartPoints = points.length
    ? points
    : [
        {
          date: new Date(),
          score: 0,
          quiz: "No activity",
        },
      ];

  const data = {
    labels: chartPoints.map((point) =>
      formatDate(point.date, {
        month: "short",
        day: "numeric",
      })
    ),
    datasets: [
      {
        label: "Quiz Scores",
        data: chartPoints.map(
          (point) => point.score
        ),
        borderColor: "#3B82F6",
        backgroundColor: "rgba(59, 130, 246, 0.18)",
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          afterLabel: (context) => {
            const point =
              chartPoints[context.dataIndex];

            return point?.quiz || "";
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: "rgba(148, 163, 184, 0.14)",
        },
        ticks: {
          color: "#8FA4C5",
        },
      },
      y: {
        grid: {
          color: "rgba(148, 163, 184, 0.14)",
        },
        ticks: {
          color: "#8FA4C5",
        },
        min: 0,
        max: 100,
      },
    },
  };

  return (
    <SurfaceCard className="h-full">
      <h2 className="mb-2 text-2xl font-bold">
        Weekly Progress
      </h2>

      <p className="mb-8 text-sm leading-6 text-[var(--text-muted)]">
        Score progression across recent quiz attempts.
      </p>

      <Line
        data={data}
        options={options}
      />
    </SurfaceCard>
  );
};

export default ProgressChart;
