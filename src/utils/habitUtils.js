
export const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const isCompletedToday = (habit, today) => {
  const completions = habit.completions ?? [];

  // Backward compatibility with old data
  if (!Array.isArray(habit.completions) && habit.done) {
    return true;
  }

  return completions.includes(today);
};

export const calculateProgress = (completed, total) => {
  if (total === 0) return 0;

  return (completed / total) * 100;
};

export const migrateHabit = (habit, today) => {
  if (Array.isArray(habit.completions)) {
    return habit;
  }

  const { done, ...rest } = habit;

  return {
    ...rest,
    completions: done ? [today] : [],
  };
};
