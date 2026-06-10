import { motion } from "framer-motion";
import { HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useTheme } from "../context/ThemeContext";

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-navy-700 shadow-sm transition-colors hover:border-navy-300 hover:bg-navy-50 dark:border-slate-700 dark:bg-navy-900 dark:text-slate-200 dark:hover:border-navy-600 dark:hover:bg-navy-800"
      aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
    >
      {theme === "light" ? (
        <HiOutlineMoon className="h-5 w-5" />
      ) : (
        <HiOutlineSun className="h-5 w-5" />
      )}
    </motion.button>
  );
}
