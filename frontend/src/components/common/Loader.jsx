const Loader = ({
  size = "md",
}) => {
  const sizeClasses = {
    sm: "h-4 w-4 border-[1.5px]",
    md: "h-6 w-6 border-2",
    lg: "h-10 w-10 border-[3px]",
  };

  return (
    <div
      className={`
        ${sizeClasses[size]}
        rounded-full
        border-white/20
        border-t-blue-400
        animate-spin
      `}
    />
  );
};

export default Loader;
