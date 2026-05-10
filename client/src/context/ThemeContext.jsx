import {
  createContext,
  useEffect,
  useState,
} from "react";

export const ThemeContext =
  createContext();

const ThemeProvider = ({
  children,
}) => {
  const [theme, setTheme] =
    useState("dark");

  useEffect(() => {
    const storedTheme =
      localStorage.getItem("theme");

    if (storedTheme) {
      setTheme(storedTheme);

      document.documentElement.setAttribute(
        "data-theme",
        storedTheme
      );
    }
  }, []);

  const toggleTheme = () => {
    const updatedTheme =
      theme === "dark"
        ? "light"
        : "dark";

    setTheme(updatedTheme);

    localStorage.setItem(
      "theme",
      updatedTheme
    );

    document.documentElement.setAttribute(
      "data-theme",
      updatedTheme
    );
  };

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;