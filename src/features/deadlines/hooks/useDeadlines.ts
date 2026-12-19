
import { useState } from "react";

import type {
  Deadline,
  DeadlineFormData,
} from "../types/deadline.types";

const initialDeadlines: Deadline[] = [
  {
    id: 1,
    title: "Complete project report",
    description: "Finish the project report.",
    date: "2026-12-20",
    time: "17:00",
    priority: "High",
    category: "Work",
  },
  {
    id: 2,
    title: "Prepare for exam",
    description: "Revise the important topics.",
    date: "2026-12-23",
    time: "10:00",
    priority: "Medium",
    category: "Study",
  },
  {
    id: 3,
    title: "Pay electricity bill",
    description: "Pay the monthly electricity bill.",
    date: "2026-12-25",
    time: "18:00",
    priority: "Low",
    category: "Bills",
  },
];

export function useDeadlines() {
  const [deadlines, setDeadlines] =
    useState<Deadline[]>(initialDeadlines);

  const addDeadline = (data: DeadlineFormData) => {
    const newDeadline: Deadline = {
      ...data,
      id: Date.now(),
      completed: false,
    };

    setDeadlines((previous) => [
      ...previous,
      newDeadline,
    ]);
  };

  return {
    deadlines,
    addDeadline,
  };
}
