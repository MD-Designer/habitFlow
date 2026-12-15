
import { AnimatePresence, motion } from "framer-motion";
import { CircleCheck } from "lucide-react";
import HabitItem from "./HabitItem";

const HabitList = ({
  habits,
  isCompleted,
  onToggle,
  onDelete,
}) => {
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm font-semibold text-gray-800 dark:text-gray-300">
          Your habits
        </h3>

        <span className="text-xs text-gray-500 dark:text-gray-600">
          {habits.length} habits
        </span>
      </div>

      <div className="space-y-3">
        <AnimatePresence mode="popLayout">
          {habits.map((habit) => (
            <HabitItem
              key={habit.id}
              habit={habit}
              isDone={isCompleted(habit)}
              onToggle={() => onToggle(habit.id)}
              onDelete={() => onDelete(habit.id)}
            />
          ))}
        </AnimatePresence>

        {habits.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-14 text-center border border-dashed border-gray-300 dark:border-white/10 rounded-2xl"
          >
            <div className="w-14 h-14 mx-auto rounded-2xl bg-orange-500/10 flex items-center justify-center mb-4">
              <CircleCheck size={26} className="text-orange-400" />
            </div>

            <h3 className="font-semibold text-gray-800 dark:text-gray-200">
              Start with one habit
            </h3>

            <p className="text-sm text-gray-500 dark:text-gray-600 mt-2">
              Your progress begins with a single action.
            </p>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default HabitList;
