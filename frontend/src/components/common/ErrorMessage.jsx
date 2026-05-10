const ErrorMessage = ({
  message,
}) => {
  return (
    <div
      className="
        bg-red-500/10
        border
        border-red-500/20
        rounded-2xl
        p-5
        text-red-300
      "
    >
      {message}
    </div>
  );
};

export default ErrorMessage;