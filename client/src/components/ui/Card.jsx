const Card = ({
  children,
  className = "",
}) => {
  return (
    <div
      className={`
        rounded-3xl
        border
        p-6
        transition-all
        duration-300
        hover:scale-[1.01]
        ${className}
      `}
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      {children}
    </div>
  );
};

export default Card;