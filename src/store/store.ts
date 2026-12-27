import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";
import { HABIT_FREQUENCY } from "../enums/habit-frequency.type";

export interface Habit {
  id: string;
  name: string;
  frequency: HABIT_FREQUENCY;
  completedDates: string[];
  createdAt: string;
}

interface HabitState {
  habits: Habit[];
  addHabit: (name: string, frequency: HABIT_FREQUENCY) => void;
  removeHabit: (id: string) => void;
  toggleHabit: (id: string, date: string) => void;
  fetchHabits: () => Promise<void>;
  isLoading: boolean;
  isError: string | null;
}

const mockHabits = [
  {
    id: "1",
    name: "Read 20 pages",
    frequency: HABIT_FREQUENCY.DAILY,
    completedDates: [
      "2026-12-21",
      "2026-12-22",
      "2026-12-23",
      "2026-12-25",
      "2026-12-26",
      "2026-12-27",
    ],
    createdAt: "2026-11-01T08:00:00.000Z",
  },
  {
    id: "2",
    name: "Strength Training / Exercise",
    frequency: HABIT_FREQUENCY.WEEKLY,
    completedDates: ["2026-12-06", "2026-12-13", "2026-12-20", "2026-12-27"],
    createdAt: "2026-11-05T09:30:00.000Z",
  },
  {
    id: "3",
    name: "Drink 2L of Water",
    frequency: HABIT_FREQUENCY.DAILY,
    completedDates: [
      "2026-12-20",
      "2026-12-21",
      "2026-12-22",
      "2026-12-23",
      "2026-12-24",
      "2026-12-25",
      "2026-12-26",
      "2026-12-27",
    ],
    createdAt: "2026-11-10T07:15:00.000Z",
  },
  {
    id: "4",
    name: "10-Minute Morning Meditation",
    frequency: HABIT_FREQUENCY.DAILY,
    completedDates: ["2026-12-22", "2026-12-24", "2026-12-27"],
    createdAt: "2026-12-01T06:45:00.000Z",
  },
  {
    id: "5",
    name: "Weekly Meal Prep & Grocery Run",
    frequency: HABIT_FREQUENCY.WEEKLY,
    completedDates: ["2026-12-07", "2026-12-14", "2026-12-21"],
    createdAt: "2026-11-15T11:00:00.000Z",
  },
  {
    id: "6",
    name: "No Screens 1 Hour Before Bed",
    frequency: HABIT_FREQUENCY.DAILY,
    completedDates: ["2026-12-24", "2026-12-25", "2026-12-26"],
    createdAt: "2026-12-10T21:00:00.000Z",
  },
  {
    id: "7",
    name: "Practice Coding / Build Side Project",
    frequency: HABIT_FREQUENCY.DAILY,
    completedDates: [
      "2026-12-18",
      "2026-12-19",
      "2026-12-20",
      "2026-12-22",
      "2026-12-23",
      "2026-12-26",
      "2026-12-27",
    ],
    createdAt: "2026-11-20T18:30:00.000Z",
  },
  {
    id: "8",
    name: "Review Weekly Budget & Expenses",
    frequency: HABIT_FREQUENCY.WEEKLY,
    completedDates: ["2026-12-13", "2026-12-20"],
    createdAt: "2026-12-01T10:00:00.000Z",
  },
];

const useHabitStore = create<HabitState>()(
  devtools(
    persist(
      (set) => ({
        habits: [],
        isLoading: false,
        isError: null,

        addHabit: (name, frequency) =>
          set((state) => ({
            habits: [
              ...state.habits,
              {
                id: Date.now().toString(),
                name,
                frequency,
                completedDates: [],
                createdAt: new Date().toISOString(),
              },
            ],
          })),

        removeHabit: (id) =>
          set((state) => ({
            habits: state.habits.filter((habit) => habit.id !== id),
          })),

        toggleHabit: (id, date) =>
          set((state) => ({
            habits: state.habits.map((habit) =>
              habit.id === id
                ? {
                    ...habit,
                    completedDates: habit.completedDates.includes(date)
                      ? habit.completedDates.filter((d) => d !== date)
                      : [...habit.completedDates, date],
                  }
                : habit,
            ),
          })),

        fetchHabits: async () => {
          set({ isLoading: true, isError: null });

          try {
            await new Promise((resolve) => setTimeout(resolve, 1000));
            set({
              habits: [
                ...new Map(
                  mockHabits.map((habit) => [habit.id, habit]),
                ).values(),
              ],
              isLoading: false,
            });
          } catch (error) {
            set({
              isLoading: false,
              isError: "Failed to fetch habits",
            });
          }
        },
      }),
      {
        name: "habit-local",
      },
    ),
  ),
);

export default useHabitStore;
