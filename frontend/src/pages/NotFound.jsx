import { Link } from "react-router-dom";
import Button from "../components/common/Button";
import SurfaceCard from "../components/common/SurfaceCard";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center px-4 py-8">
      <SurfaceCard
        strong
        className="max-w-2xl text-center"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--brand)]">
          404
        </p>

        <h1 className="mt-4 text-4xl font-bold sm:text-5xl">
          This workspace view does not exist
        </h1>

        <p className="mt-4 text-sm leading-7 text-[var(--text-muted)] sm:text-base">
          The route you opened is not part of the current application map. Head back to the dashboard and continue from the active workspace.
        </p>

        <div className="mt-8 flex justify-center">
          <Button
            as={Link}
            to="/dashboard"
            size="lg"
            fullWidth={false}
          >
            Back to dashboard
          </Button>
        </div>
      </SurfaceCard>
    </div>
  );
};

export default NotFound;
