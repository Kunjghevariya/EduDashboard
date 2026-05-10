import clsx from "clsx";

const SurfaceCard = ({
  children,
  className = "",
  strong = false,
}) => {
  return (
    <section
      className={clsx(
        strong
          ? "app-surface-strong"
          : "app-surface",
        "rounded-[28px] p-5 sm:p-6",
        className
      )}
    >
      {children}
    </section>
  );
};

export default SurfaceCard;
