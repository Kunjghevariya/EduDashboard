import {
  FaMoon,
  FaSun,
} from "react-icons/fa";

import useTheme from "../../hooks/useTheme";

const ThemeToggle = () => {
  const {
    theme,
    toggleTheme,
  } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="
        w-12
        h-12
        rounded-2xl
        flex
        items-center
        justify-center
        border
        transition-all
      "
      style={{
        background: "var(--card)",
        borderColor: "var(--border)",
      }}
    >
      {theme === "dark" ? (
        <FaSun />
      ) : (
        <FaMoon />
      )}
    </button>
  );
};

export default ThemeToggle;