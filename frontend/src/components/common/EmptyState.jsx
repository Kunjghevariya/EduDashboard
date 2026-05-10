import SurfaceCard from "./SurfaceCard";

const EmptyState = ({
  title,
  description,
  action,
}) => {
  return (
    <SurfaceCard className="flex flex-col items-center justify-center py-16 text-center">
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-3xl bg-blue-500/12 text-3xl">
        📚
      </div>

      <h2 className="text-2xl font-bold sm:text-3xl">
        {title}
      </h2>

      <p className="mt-3 max-w-xl text-sm leading-6 text-[var(--text-muted)] sm:text-base">
        {description}
      </p>

      {action ? (
        <div className="mt-6">{action}</div>
      ) : null}
    </SurfaceCard>
  );
};

export default EmptyState;
