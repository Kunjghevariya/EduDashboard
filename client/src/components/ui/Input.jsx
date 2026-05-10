const Input = ({
  type = "text",
  placeholder,
  ...props
}) => {
  return (
    <input
      type={type}
      placeholder={placeholder}
      {...props}
      className="
        w-full
        p-4
        rounded-2xl
        outline-none
        border
        transition-all
      "
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
        color: "var(--text)",
      }}
    />
  );
};

export default Input;