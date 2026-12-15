import { renderHook, act } from "@testing-library/react";
import { describe, it, expect, beforeEach } from "vitest";
import useHabits from "./useHabits";

describe("useHabits", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("should add a new habit", () => {
    const { result } = renderHook(() => useHabits());

    act(() => {
      result.current.addHabit("Drink water");
    });

    expect(result.current.habits).toHaveLength(1);
    expect(result.current.habits[0].title).toBe("Drink water");
  });

  it("should not add a habit with an empty title", () => {
    const { result } = renderHook(() => useHabits());

    let resultValue;

    act(() => {
      resultValue = result.current.addHabit(" ");
    });

    expect(resultValue).toBe(false);
    expect(result.current.habits).toHaveLength(0);
  });

  it("should delete a habit", () => {
  const { result } = renderHook(() => useHabits());

  act(() => {
    result.current.addHabit("Reading");
  });

  expect(result.current.habits).toHaveLength(1);

  const habitId = result.current.habits[0].id;

  act(() => {
    result.current.deleteHabit(habitId);
  });

  expect(result.current.habits).toHaveLength(0);
});
});
