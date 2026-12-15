
import { motion } from "framer-motion";

const HabitProgress = ({ completed, total, progress }) => {
  return (
    <div className="mb-8">
      <div className="flex justify-between items-center mb-3">
        <div>
          <h2 className="font-semibold text-lg">
            Today's progress
          </h2>

          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Keep showing up for yourself.
          </p>
        </div>

        <span className="text-orange-400 font-semibold">
          {completed}/{total}
        </span>
      </div>

      <div
        className="h-2 bg-gray-200 dark:bg-white/[0.06] rounded-full overflow-hidden"
        role="progressbar"
        aria-valuenow={Math.round(progress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Daily habit progress"
      >
        <motion.div
          className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        />
      </div>
    </div>
  );
};

export default HabitProgress;
