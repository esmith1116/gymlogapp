export type WorkoutCategory = "push" | "pull" | "legs" | "cardio" | "full body";
export type WorkoutStatus = "todo" | "doing" | "done";

export interface Workout {
  id: number;
  date: string;
  exercise: string;
  sets: number;
  repsOrDuration: string;
  weight: string;
  category: WorkoutCategory;
  status: WorkoutStatus;
}

export const thisWeeksWorkouts: Workout[] = [
  {
    id: 0,
    date: "2025-06-05",
    exercise: "Back Squat",
    sets: 4,
    repsOrDuration: "4x6",
    weight: "225 lbs",
    category: "legs",
    status: "done",
  },
  {
    id: 1,
    date: "2025-06-06",
    exercise: "Bench Press",
    sets: 4,
    repsOrDuration: "5x5",
    weight: "185 lbs",
    category: "push",
    status: "done",
  },
  {
    id: 2,
    date: "2025-06-07",
    exercise: "Deadlift",
    sets: 3,
    repsOrDuration: "3x5",
    weight: "275 lbs",
    category: "pull",
    status: "doing",
  },
  {
    id: 3,
    date: "2025-06-08",
    exercise: "Rowing Machine",
    sets: 1,
    repsOrDuration: "20 min",
    weight: "—",
    category: "cardio",
    status: "todo",
  },
];
