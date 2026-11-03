import { useEffect, useState } from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const THEME_STORAGE_KEY = "pregenat-theme";

function ThemeToggle() {
  const [isDarkMode, setIsDarkMode] = useState(
    () => window.localStorage.getItem(THEME_STORAGE_KEY) === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    window.localStorage.setItem(THEME_STORAGE_KEY, isDarkMode ? "dark" : "light");
  }, [isDarkMode]);

  return (
    <button
      type="button"
      className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-pink-200 bg-white/70 p-2.5 text-pink-700 transition-colors duration-200 hover:bg-pink-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
      aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
      aria-pressed={isDarkMode}
      onClick={() => setIsDarkMode((dark) => !dark)}
    >
      {isDarkMode ? (
        <FaSun aria-hidden="true" />
      ) : (
        <FaMoon aria-hidden="true" />
      )}
    </button>
  );
}

export default ThemeToggle;
