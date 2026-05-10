const Button = ({
  children,
  className = "",
  ...props
}) => {
  return (
    <button
      {...props}
      className={`
        px-6
        py-3
        rounded-2xl
        font-semibold
        transition-all
        duration-300
        hover:opacity-90
        hover:scale-[1.02]
        ${className}
      `}
      style={{
        background: "var(--primary)",
        color: "#fff",
      }}
    >
      {children}
    </button>
  );
};

export default Button;