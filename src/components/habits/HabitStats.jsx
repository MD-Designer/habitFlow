
import { motion } from "framer-motion";
import { Target, Trophy, Flame } from "lucide-react";

const HabitStats = ({ total, completed, progress }) => {
  const stats = [
    {
      label: "Total Habits",
      value: total,
      icon: Target,
    },
    {
      label: "Completed",
      value: completed,
      icon: Trophy,
    },
    {
      label: "Daily Progress",
      value: `${Math.round(progress)}%`,
      icon: Flame,
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      {stats.map((stat, index) => {
        const Icon = stat.icon;

        return (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-[#151519] border border-gray-200 dark:border-white/[0.06] rounded-2xl p-5 shadow-sm dark:shadow-none transition-colors"
          >
            <div className="flex justify-between items-center mb-5">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {stat.label}
              </span>

              <Icon size={19} className="text-orange-400" />
            </div>

            <p className="text-3xl font-semibold tracking-tight">
              {stat.value}
            </p>
          </motion.div>
        );
      })}
    </div>
  );
};

export default HabitStats;
