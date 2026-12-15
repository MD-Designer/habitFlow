
import { Check, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

const HabitItem = ({
  habit,
  isDone,
  onToggle,
  onDelete,
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, x: -30, scale: 0.95 }}
      transition={{ duration: 0.25 }}
      className={`group flex items-center justify-between gap-4 p-4 rounded-2xl border transition-colors ${
        isDone
          ? "bg-orange-50 dark:bg-orange-500/[0.04] border-orange-200 dark:border-orange-500/10"
          : "bg-white dark:bg-[#0e0e12] border-gray-200 dark:border-white/[0.05] hover:border-orange-300 dark:hover:border-white/10"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-pressed={isDone}
        className="flex items-center gap-4 flex-1 min-w-0 text-left"
      >
        <motion.div
          animate={{
            scale: isDone ? [1, 1.2, 1] : 1,
          }}
          className={`w-6 h-6 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
            isDone
              ? "bg-orange-500 border-orange-500"
              : "border-gray-400 dark:border-gray-600 group-hover:border-orange-400"
          }`}
        >
          {isDone && (
            <Check size={14} className="text-black" />
          )}
        </motion.div>

        <span
          className={`text-sm font-medium transition-all truncate ${
            isDone
              ? "text-gray-400 dark:text-gray-500 line-through"
              : "text-gray-800 dark:text-gray-200"
          }`}
        >
          {habit.title}
        </span>
      </button>

      <button
        type="button"
        onClick={onDelete}
        aria-label={`Delete ${habit.title}`}
        className="text-gray-400 dark:text-gray-600 hover:text-red-500 dark:hover:text-red-400 hover:bg-red-400/10 p-2 rounded-lg opacity-100 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-all"
      >
        <Trash2 size={17} />
      </button>
    </motion.div>
  );
};

export default HabitItem;
