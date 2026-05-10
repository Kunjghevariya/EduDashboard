import { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "theme";

const getSystemTheme = () =>
  window.matchMedia(
    "(prefers-color-scheme: light)"
  ).matches
    ? "light"
    : "dark";

const getInitialTheme = () => {
  const storedTheme = localStorage.getItem(
    THEME_STORAGE_KEY
  );

  if (storedTheme === "light" || storedTheme === "dark") {
    return storedTheme;
  }

  return getSystemTheme();
};

const useTheme = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle(
      "light",
      theme === "light"
    );
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    localStorage.setItem(
      THEME_STORAGE_KEY,
      theme
    );
  }, [theme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: light)"
    );

    const handleChange = (event) => {
      if (
        localStorage.getItem(
          THEME_STORAGE_KEY
        )
      ) {
        return;
      }

      setTheme(event.matches ? "light" : "dark");
    };

    mediaQuery.addEventListener(
      "change",
      handleChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleChange
      );
    };
  }, []);

  const toggleTheme = () => {
    setTheme((currentTheme) =>
      currentTheme === "dark"
        ? "light"
        : "dark"
    );
  };

  return {
    theme,
    toggleTheme,
  };
};

export default useTheme;
