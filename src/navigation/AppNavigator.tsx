
import React, { useState } from "react";

import DashboardScreen from "../features/deadlines/screens/DashboardScreen";
import AddDeadlineScreen from "../features/deadlines/screens/AddDeadlineScreen";

import { useDeadlines } from "../features/deadlines/hooks/useDeadlines";

export default function AppNavigator() {
  const [currentScreen, setCurrentScreen] =
    useState<"dashboard" | "add-deadline">("dashboard");

  const { deadlines, addDeadline } = useDeadlines();

  const handleSave = (data: Parameters<typeof addDeadline>[0]) => {
    addDeadline(data);
    setCurrentScreen("dashboard");
  };

  if (currentScreen === "add-deadline") {
    return (
      <AddDeadlineScreen
        onSave={handleSave}
        onBack={() => setCurrentScreen("dashboard")}
      />
    );
  }

  return (
    <DashboardScreen
      deadlines={deadlines}
      onAddDeadline={() => setCurrentScreen("add-deadline")}
    />
  );
}
