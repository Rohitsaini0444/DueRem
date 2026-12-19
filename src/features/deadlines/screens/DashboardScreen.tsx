
import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";

import type { Deadline } from "../types/deadline.types";
import DeadlineCard from "../components/DeadlineCard";
import { formatDate } from "../utils/deadline.utils";

type Props = {
  deadlines: Deadline[];
  onAddDeadline: () => void;
};

export default function DashboardScreen({
  deadlines,
  onAddDeadline,
}: Props) {
  const today = formatDate(new Date());

  const upcoming = deadlines.filter(
    (item) => !item.completed && item.date >= today
  );

  const overdue = deadlines.filter(
    (item) => !item.completed && item.date < today
  );

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.brand}>DueRem.</Text>
            <Text style={styles.subtitle}>
              Stay ahead of every deadline.
            </Text>
          </View>

          <Text style={styles.date}>
            {new Date().toDateString()}
          </Text>
        </View>

        <View style={styles.hero}>
          <Text style={styles.heroTitle}>
            Your time matters.
          </Text>
          <Text style={styles.heroSubtitle}>
            Keep track of what needs to get done.
          </Text>
        </View>

        <View style={styles.stats}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {deadlines.filter((item) => !item.completed).length}
            </Text>
            <Text style={styles.statLabel}>Total</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {upcoming.length}
            </Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statNumber}>
              {overdue.length}
            </Text>
            <Text style={styles.statLabel}>Overdue</Text>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Your deadlines
          </Text>
          <Text style={styles.sectionCount}>
            {deadlines.length} tasks
          </Text>
        </View>

        {deadlines.map((deadline) => (
          <DeadlineCard
            key={deadline.id}
            deadline={deadline}
          />
        ))}

        {deadlines.length === 0 && (
          <Text style={styles.empty}>
            No deadlines yet. Add your first one!
          </Text>
        )}

        <Text style={styles.footer}>
          Made to keep you on track. ✨
        </Text>
      </ScrollView>

      <TouchableOpacity
        style={styles.addButton}
        onPress={onAddDeadline}
        activeOpacity={0.8}
      >
        <Text style={styles.addButtonText}>＋</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 22,
    paddingBottom: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  brand: {
    fontSize: 30,
    fontWeight: "800",
    color: "#242B45",
  },
  subtitle: {
    color: "#858BA0",
    marginTop: 4,
  },
  date: {
    color: "#858BA0",
    fontSize: 11,
  },
  hero: {
    marginHorizontal: 20,
    padding: 24,
    borderRadius: 22,
    backgroundColor: "#5146E5",
  },
  heroTitle: {
    fontSize: 25,
    color: "#FFFFFF",
    fontWeight: "800",
  },
  heroSubtitle: {
    color: "#E4E2FF",
    marginTop: 8,
  },
  stats: {
    flexDirection: "row",
    marginHorizontal: 14,
    marginTop: 18,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    marginHorizontal: 6,
    padding: 17,
    borderRadius: 16,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: "800",
    color: "#242B45",
  },
  statLabel: {
    color: "#858BA0",
    marginTop: 5,
  },
  sectionHeader: {
    marginHorizontal: 22,
    marginTop: 28,
    marginBottom: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: "800",
    color: "#242B45",
  },
  sectionCount: {
    color: "#858BA0",
  },
  empty: {
    textAlign: "center",
    marginTop: 35,
    color: "#858BA0",
  },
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
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 34,
    marginTop: -3,
  },
});
