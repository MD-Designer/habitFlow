
import { motion } from "framer-motion";

import { useTheme } from "../context/ThemeContext";
import useHabits from "../hooks/useHabits";

import HabitHeader from "../components/habits/HabitHeader";
import HabitStats from "../components/habits/HabitStats";
import HabitProgress from "../components/habits/HabitProgress";
import HabitForm from "../components/habits/HabitForm";
import HabitList from "../components/habits/HabitList";

const Habits = () => {
  const { theme, toggleTheme } = useTheme();

  const {
    habits,
    completed,
    progress,
    addHabit,
    deleteHabit,
    toggleHabit,
    isCompleted,
  } = useHabits();

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-[#0b0b0e] text-gray-900 dark:text-white px-5 py-12 transition-colors duration-300">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <HabitHeader
          theme={theme}
          toggleTheme={toggleTheme}
        />

        {/* Statistics */}
        <HabitStats
          total={habits.length}
          completed={completed}
          progress={progress}
        />

        {/* Main Card */}
        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white dark:bg-[#151519] border border-gray-200 dark:border-white/[0.07] rounded-3xl p-5 md:p-8 shadow-sm dark:shadow-none transition-colors"
        >

          {/* Progress */}
          <HabitProgress
            completed={completed}
            total={habits.length}
            progress={progress}
          />

          {/* Add Habit */}
          <HabitForm onAdd={addHabit} />

          {/* Habit List */}
          <HabitList
            habits={habits}
            isCompleted={isCompleted}
            onToggle={toggleHabit}
            onDelete={deleteHabit}
          />

          {/* Footer */}
          {habits.length > 0 && (
            <div className="mt-7 pt-5 border-t border-gray-200 dark:border-white/[0.06] flex items-center justify-between">
              <p className="text-xs text-gray-500 dark:text-gray-600">
                Consistency beats perfection.
              </p>

              <span className="text-xs text-orange-400 font-medium">
                {progress === 100
                  ? "All habits completed!"
                  : "Keep going ✨"}
              </span>
            </div>
          )}
        </motion.section>

        {/* Page Footer */}
        <p className="text-center text-xs text-gray-500 dark:text-gray-700 mt-8">
          Designed for consistency · Built for growth
        </p>

      </div>
    </main>
  );
};

export default Habits;
