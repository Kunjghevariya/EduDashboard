import {
  BarChart3,
  GraduationCap,
  ShieldCheck,
} from "lucide-react";
import {
  motion,
} from "framer-motion";
import SurfaceCard from "../components/common/SurfaceCard";

const AuthLayout = ({
  title,
  subtitle,
  children,
  footer,
}) => {
  const highlights = [
    {
      label: "Learner health",
      value: "96%",
      icon: ShieldCheck,
    },
    {
      label: "Courses synced",
      value: "24",
      icon: GraduationCap,
    },
    {
      label: "Insights ready",
      value: "Live",
      icon: BarChart3,
    },
  ];

  return (
    <div className="min-h-screen px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto grid min-h-[calc(100vh-2.5rem)] max-w-7xl gap-5 lg:grid-cols-[1.1fr,0.9fr]">
        <SurfaceCard
          strong
          className="app-grid relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10"
        >
          <motion.div
            animate={{
              x: [0, 12, 0],
              y: [0, -10, 0],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -left-10 top-10 h-44 w-44 rounded-full bg-blue-500/18 blur-3xl"
          />
          <motion.div
            animate={{
              x: [0, -16, 0],
              y: [0, 12, 0],
            }}
            transition={{
              duration: 14,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute right-8 top-24 h-52 w-52 rounded-full bg-violet-500/18 blur-3xl"
          />
          <div className="pointer-events-none absolute inset-0 opacity-40">
            {Array.from({ length: 18 }).map(
              (_, index) => (
                <span
                  key={index}
                  className="absolute h-1.5 w-1.5 rounded-full bg-white/25"
                  style={{
                    left: `${10 + (index % 6) * 15}%`,
                    top: `${12 + Math.floor(index / 6) * 24}%`,
                  }}
                />
              )
            )}
          </div>

          <div className="relative flex h-full flex-col justify-between gap-10">
            <div className="space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs font-semibold uppercase tracking-[0.24em] text-[var(--text-secondary)]">
                Enterprise Learning Hub
              </div>

              <div className="space-y-4">
                <h1 className="max-w-xl text-4xl font-bold text-balance sm:text-5xl lg:text-6xl">
                  Train teams with cleaner data, stronger workflows, and responsive delivery.
                </h1>

                <p className="max-w-2xl text-base leading-7 text-[var(--text-muted)] sm:text-lg">
                  A mobile-first learning platform for modern organizations that want structured progress, consistent execution, and a dashboard leaders can trust.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {highlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.label}
                    className="app-panel glass-outline rounded-[24px] p-4"
                  >
                    <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-500/12 text-blue-300">
                      <Icon className="h-5 w-5" />
                    </div>

                    <p className="text-2xl font-bold">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm text-[var(--text-muted)]">
                      {item.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </SurfaceCard>

        <div className="flex items-center justify-center">
          <SurfaceCard
            strong
            className="glass-outline relative w-full max-w-xl overflow-hidden px-6 py-8 sm:px-8"
          >
            <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-r from-blue-500/12 via-transparent to-violet-500/12" />
            <div className="mb-8 space-y-3">
              <p className="text-sm font-semibold uppercase tracking-[0.24em] text-[var(--brand)]">
                Student workspace
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                {title}
              </h2>
              <p className="text-sm leading-6 text-[var(--text-muted)] sm:text-base">
                {subtitle}
              </p>
            </div>

            {children}

            {footer ? (
              <div className="mt-6">{footer}</div>
            ) : null}
          </SurfaceCard>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
