
import type { Category, Priority } from "../types/deadline.types";

export const PRIORITIES: Priority[] = [
  "High",
  "Medium",
  "Low",
];

export const CATEGORIES: Category[] = [
  "Work",
  "Study",
  "Personal",
  "Bills",
];

export const PRIORITY_COLORS: Record<Priority, string> = {
  High: "#EF4444",
  Medium: "#F59E0B",
  Low: "#22C55E",
};
