const PageHeader = ({
  eyebrow,
  title,
  description,
  action,
}) => {
  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
      <div className="space-y-2">
        {eyebrow ? (
          <p className="text-sm font-semibold uppercase tracking-[0.28em] text-[var(--brand)]">
            {eyebrow}
          </p>
        ) : null}

        <h1 className="text-3xl font-bold text-balance sm:text-4xl">
          {title}
        </h1>

        {description ? (
          <p className="max-w-3xl text-sm leading-6 text-[var(--text-muted)] sm:text-base">
            {description}
          </p>
        ) : null}
      </div>

      {action ? (
        <div className="shrink-0">{action}</div>
      ) : null}
    </div>
  );
};

export default PageHeader;
