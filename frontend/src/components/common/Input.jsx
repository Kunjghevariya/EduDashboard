import clsx from "clsx";

const Input = ({
  label,
  type = "text",
  placeholder,
  error,
  icon: Icon,
  className = "",
  inputClassName = "",
  ...props
}) => {
  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <label className="text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </label>

      <div className="relative">
        {Icon ? (
          <Icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />
        ) : null}

        <input
          type={type}
          placeholder={placeholder}
          className={clsx(
            "w-full rounded-2xl border bg-white/5 px-4 py-3 text-[var(--text)] outline-none transition duration-200 placeholder:text-[var(--text-muted)] focus:border-blue-500/60 focus:ring-4 focus:ring-blue-500/10",
            Icon && "pl-11",
            error
              ? "border-rose-400/60"
              : "border-[color:var(--border)]",
            inputClassName
          )}
          {...props}
        />
      </div>

      {error ? (
        <p className="text-sm text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default Input;
