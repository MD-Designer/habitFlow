
import { Moon, Sun, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const HabitHeader = ({ theme, toggleTheme }) => {
  return (
    <>
      <div className="flex items-center justify-end mb-6">
        <button
          onClick={toggleTheme}
          aria-label="Toggle theme"
          className="p-3 rounded-xl bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-700 transition-colors"
        >
          {theme === "light" ? (
            <Moon size={20} />
          ) : (
            <Sun size={20} />
          )}
        </button>
      </div>

      <motion.header
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <div className="flex items-center gap-2 text-orange-400 mb-4">
          <Sparkles size={18} />

          <span className="text-xs font-semibold tracking-[0.2em] uppercase">
            Personal Growth
          </span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Build better habits.
        </h1>

        <p className="text-gray-500 dark:text-gray-400 mt-3">
          Small actions. Consistent effort. Extraordinary results.
        </p>
      </motion.header>
    </>
  );
};

export default HabitHeader;
