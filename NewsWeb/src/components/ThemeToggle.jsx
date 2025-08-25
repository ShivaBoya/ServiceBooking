// src/components/ThemeToggle.jsx
import { useTheme } from "../context/ThemeContext";
import { Moon, Sun } from "lucide-react";

const ThemeToggle = () => {
  const { dark, toggle } = useTheme();
  return (
    <button
      onClick={toggle}
      className="rounded-xl px-3 py-2 border dark:border-gray-700 border-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 transition"
      title="Toggle theme"
    >
      {dark ? <Sun size={18} /> : <Moon size={18} />}
    </button>
  );
};

export default ThemeToggle;
