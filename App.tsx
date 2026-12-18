
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
} from "react-native";

type Task = {
  id: number;
  title: string;
  date: string;
  priority: "High" | "Medium" | "Low";
  category: string;
};

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([
    {
      id: 1,
      title: "Complete project report",
      date: "2026-12-20",
      priority: "High",
      category: "Work",
    },
    {
      id: 2,
      title: "Prepare for exam",
      date: "2026-12-23",
      priority: "Medium",
      category: "Study",
    },
    {
      id: 3,
      title: "Pay electricity bill",
      date: "2026-12-25",
      priority: "Low",
      category: "Bills",
    },
  ]);

  const today = new Date().toISOString().slice(0, 10);

  const upcoming = tasks.filter((task) => task.date >= today);
  const overdue = tasks.filter((task) => task.date < today);

  const getDaysLeft = (date: string) => {
    const target = new Date(date + "T00:00:00");
    const now = new Date();
    now.setHours(0, 0, 0, 0);
    return Math.ceil(
      (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)
    );
  };

  const priorityColor = (priority: string) => {
    if (priority === "High") return "#EF4444";
    if (priority === "Medium") return "#F59E0B";
    return "#22C55E";
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>DueRem.</Text>
            <Text style={styles.subtitle}>Stay ahead of every deadline.</Text>
          </View>
          <Text style={styles.date}>{new Date().toDateString()}</Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>Your time matters.</Text>
          <Text style={styles.heroSubtitle}>
            Keep track of what needs to get done.
          </Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{tasks.length}</Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{upcoming.length}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>{overdue.length}</Text>
            <Text style={styles.statLabel}>Overdue</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Your deadlines</Text>
          <Text style={styles.sectionCount}>{tasks.length} tasks</Text>
        </View>

        {tasks.map((task) => {
          const days = getDaysLeft(task.date);

          return (
            <View key={task.id} style={styles.taskCard}>
              <View
                style={[
                  styles.priorityLine,
                  { backgroundColor: priorityColor(task.priority) },
                ]}
              />
              <View style={styles.taskContent}>
                <View style={styles.taskTop}>
                  <Text style={styles.taskTitle}>{task.title}</Text>
                  <Text
                    style={[
                      styles.priority,
                      { color: priorityColor(task.priority) },
                    ]}
                  >
                    {task.priority}
                  </Text>
                </View>
                <Text style={styles.category}>{task.category}</Text>
                <View style={styles.taskBottom}>
                  <Text style={styles.taskDate}>{task.date}</Text>
                  <Text style={styles.days}>
                    {days < 0
                      ? `${Math.abs(days)} days overdue`
                      : days === 0
                      ? "Due today"
                      : `${days} days left`}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}

        {tasks.length === 0 && (
          <Text style={styles.empty}>No deadlines yet. Add your first one!</Text>
        )}

        <Text style={styles.footer}>Made to keep you on track. ✨</Text>
      </ScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={() =>
          setTasks((previous) => [
            ...previous,
            {
              id: Date.now(),
              title: "New deadline",
              date: "2026-12-30",
              priority: "Medium",
              category: "Personal",
            },
          ])
        }
      >
        <Text style={styles.addButtonText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F5F7FB" },
  header: {
    paddingTop: 60,
    paddingHorizontal: 22,
    paddingBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: { fontSize: 30, fontWeight: "800", color: "#242B45" },
  subtitle: { color: "#858BA0", marginTop: 4 },
  date: { color: "#858BA0", fontSize: 11 },
  hero: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 22,
    backgroundColor: "#5146E5",
  },
  heroTitle: { fontSize: 25, color: "white", fontWeight: "800" },
  heroSubtitle: { color: "#E4E2FF", marginTop: 8 },
  stats: {
    flexDirection: "row",
    marginHorizontal: 14,
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: "white",
    marginHorizontal: 6,
    padding: 17,
    borderRadius: 16,
  },
  statNumber: { fontSize: 25, fontWeight: "800", color: "#242B45" },
  statLabel: { color: "#858BA0", marginTop: 5 },
  sectionHeader: {
    marginHorizontal: 22,
    marginTop: 28,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionTitle: { fontSize: 19, fontWeight: "800", color: "#242B45" },
  sectionCount: { color: "#858BA0" },
  taskCard: {
    flexDirection: "row",
    backgroundColor: "white",
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  priorityLine: { width: 5 },
  taskContent: { flex: 1, padding: 15 },
  taskTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  taskTitle: {
    fontSize: 15,
    fontWeight: "700",
    color: "#242B45",
    flex: 1,
  },
  priority: { fontSize: 11, fontWeight: "700", marginLeft: 8 },
  category: { color: "#858BA0", marginTop: 7, fontSize: 12 },
  taskBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 15,
  },
  taskDate: { color: "#858BA0", fontSize: 12 },
  days: { color: "#5146E5", fontSize: 12, fontWeight: "700" },
  empty: { textAlign: "center", marginTop: 35, color: "#858BA0" },
  footer: {
    textAlign: "center",
    marginTop: 25,
    marginBottom: 100,
    color: "#A0A5B5",
  },
  addButton: {
    position: "absolute",
    bottom: 25,
    right: 22,
    backgroundColor: "#5146E5",
    width: 60,
    height: 60,
    borderRadius: 30,
    alignItems: "center",
    justifyContent: "center",
    elevation: 6,
  },
  addButtonText: { color: "white", fontSize: 34, marginTop: -3 },
});
