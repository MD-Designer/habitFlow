
import { useEffect, useMemo } from "react";
import useLocalStorage from "./useLocalStorage";


import {
  getLocalDate,
  isCompletedToday,
  migrateHabit,
  calculateProgress,
} from "../utils/habitUtils";

const useHabits = () => {
  const [habits, setHabits] = useLocalStorage("habits", []);

  const today = getLocalDate();

  // Migrate old habit data
  useEffect(() => {
    const needsMigration = habits.some(
      (habit) => !Array.isArray(habit.completions),
    );

    if (!needsMigration) return;

    setHabits((prev) =>
      prev.map((habit) => migrateHabit(habit, today)),
    );
  }, [habits, setHabits, today]);

  // Add habit
  const addHabit = (title) => {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) return false;

    const newHabit = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      completions: [],
      createdAt: today,
    };

    setHabits((prev) => [...prev, newHabit]);

    return true;
  };

  // Delete habit
  const deleteHabit = (id) => {
    setHabits((prev) =>
      prev.filter((habit) => habit.id !== id),
    );
  };

  // Toggle habit completion
  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;

        const completions = habit.completions ?? [];

        const alreadyCompleted = completions.includes(today);

        const updatedCompletions = alreadyCompleted
          ? completions.filter((date) => date !== today)
          : [...completions, today];

        return {
          ...habit,
          completions: updatedCompletions,
        };
      }),
    );
  };

  // Statistics
  const completed = useMemo(
    () => habits.filter((habit) =>
      isCompletedToday(habit, today),
    ).length,
    [habits, today],
  );

  const progress = useMemo(
    () => calculateProgress(completed, habits.length),
    [completed, habits.length],
  );

  const remaining = habits.length - completed;

  return {
    habits,
    today,
    completed,
    progress,
    remaining,
    addHabit,
    deleteHabit,
    toggleHabit,
    isCompleted: (habit) => isCompletedToday(habit, today),
  };
};

export default useHabits;
