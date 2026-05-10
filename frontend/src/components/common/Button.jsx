import clsx from "clsx";

const Button = ({
  children,
  as: Component = "button",
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = true,
  className = "",
  ...props
}) => {
  const variantClasses = {
    primary:
      "bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-lg shadow-blue-500/20 hover:brightness-110",
    secondary:
      "border border-[color:var(--border)] bg-white/5 text-[var(--text)] hover:bg-white/10",
    ghost:
      "bg-transparent text-[var(--text-secondary)] hover:bg-white/5 hover:text-[var(--text)]",
  };

  const sizeClasses = {
    sm: "h-11 px-4 text-sm",
    md: "h-12 px-5 text-sm sm:text-base",
    lg: "h-14 px-6 text-sm sm:text-base",
    icon: "h-11 w-11 p-0",
  };

  return (
    <Component
      {...(Component === "button"
        ? { type }
        : {})}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-2xl font-semibold transition duration-200 active:scale-[0.99] disabled:pointer-events-none disabled:opacity-50",
        fullWidth && "w-full",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    >
      {children}
    </Component>
  );
};

export default Button;
