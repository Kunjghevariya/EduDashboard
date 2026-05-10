import { useMemo, useState } from "react";
import {
  Eye,
  EyeOff,
  LockKeyhole,
} from "lucide-react";
import clsx from "clsx";
import { getPasswordStrength } from "../../utils/passwordStrength";

const strengthColors = [
  "bg-slate-500/40",
  "bg-rose-400",
  "bg-amber-400",
  "bg-blue-400",
  "bg-violet-400",
];

const PasswordField = ({
  label = "Password",
  placeholder = "Enter password",
  value = "",
  error,
  showStrength = false,
  className = "",
  inputClassName = "",
  ...props
}) => {
  const [visible, setVisible] = useState(false);
  const strength = useMemo(
    () => getPasswordStrength(value),
    [value]
  );

  return (
    <div className={clsx("flex flex-col gap-2", className)}>
      <label className="text-sm font-medium text-[var(--text-secondary)]">
        {label}
      </label>

      <div className="relative">
        <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--text-muted)]" />

        <input
          type={visible ? "text" : "password"}
          placeholder={placeholder}
          className={clsx(
            "w-full rounded-2xl border bg-white/5 px-4 py-3 pl-11 pr-14 text-[var(--text)] outline-none transition duration-200 placeholder:text-[var(--text-muted)] focus:border-[color:var(--brand)] focus:ring-4 focus:ring-blue-500/10",
            error
              ? "border-rose-400/60"
              : "border-[color:var(--border)]",
            inputClassName
          )}
          {...props}
        />

        <button
          type="button"
          onClick={() =>
            setVisible((current) => !current)
          }
          className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-xl text-[var(--text-muted)] transition hover:bg-white/5 hover:text-[var(--text)]"
          aria-label={
            visible
              ? "Hide password"
              : "Show password"
          }
        >
          {visible ? (
            <EyeOff className="h-4.5 w-4.5" />
          ) : (
            <Eye className="h-4.5 w-4.5" />
          )}
        </button>
      </div>

      {showStrength ? (
        <div className="rounded-2xl border border-[color:var(--border)] bg-white/[0.03] p-3">
          <div className="mb-3 flex items-center justify-between gap-4 text-xs uppercase tracking-[0.18em] text-[var(--text-muted)]">
            <span>Password strength</span>
            <span className="font-semibold text-[var(--text-secondary)]">
              {strength.label}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[0, 1, 2, 3].map((index) => (
              <span
                key={index}
                className={clsx(
                  "h-1.5 rounded-full bg-white/8",
                  strength.score >= index + 1 &&
                    strengthColors[
                      Math.max(strength.score, 1)
                    ]
                )}
              />
            ))}
          </div>

          <p className="mt-3 text-sm text-[var(--text-muted)]">
            {strength.hint}
          </p>
        </div>
      ) : null}

      {error ? (
        <p className="text-sm text-rose-300">
          {error}
        </p>
      ) : null}
    </div>
  );
};

export default PasswordField;
