
export const formatDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
};

export const getDaysLeft = (date: string): number => {
  const target = new Date(`${date}T00:00:00`);
  const today = new Date();

  today.setHours(0, 0, 0, 0);

  return Math.ceil(
    (target.getTime() - today.getTime()) / 86400000
  );
};

export const getCountdownLabel = (date: string): string => {
  const days = getDaysLeft(date);

  if (days < 0) return `${Math.abs(days)} days overdue`;
  if (days === 0) return "Due today";

  return `${days} days left`;
};
