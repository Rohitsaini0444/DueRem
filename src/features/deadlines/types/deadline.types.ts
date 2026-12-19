
export type Priority = "High" | "Medium" | "Low";

export type Category =
  | "Work"
  | "Study"
  | "Personal"
  | "Bills";

export type Deadline = {
  id: number;
  title: string;
  description: string;
  date: string;
  time: string;
  priority: Priority;
  category: Category;
  completed?: boolean;
};

export type DeadlineFormData = Omit<
  Deadline,
  "id" | "completed"
>;
