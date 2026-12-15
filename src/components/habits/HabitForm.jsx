
import { useState } from "react";
import { Plus } from "lucide-react";
import { motion } from "framer-motion";

const HabitForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const added = onAdd(title);

    if (added) {
      setTitle("");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col sm:flex-row gap-3 mb-8"
    >
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="What habit do you want to build?"
        maxLength={80}
        aria-label="New habit title"
        className="flex-1 bg-gray-50 dark:bg-[#0e0e12] border border-gray-200 dark:border-white/10 rounded-xl px-5 py-3.5 text-sm text-gray-900 dark:text-white outline-none transition-all placeholder:text-gray-400 dark:placeholder:text-gray-600 focus:border-orange-500/60 focus:ring-4 focus:ring-orange-500/10"
      />

      <motion.button
        type="submit"
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.96 }}
        className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-400 text-black font-semibold px-6 py-3.5 rounded-xl transition-colors"
      >
        <Plus size={18} />
        Add habit
      </motion.button>
    </form>
  );
};

export default HabitForm;
