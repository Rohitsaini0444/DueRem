
import React from "react";
import { View, Text, StyleSheet } from "react-native";

import type { Deadline } from "../types/deadline.types";
import {
  PRIORITY_COLORS,
} from "../utils/deadline.constants";
import {
  getCountdownLabel,
} from "../utils/deadline.utils";
import PriorityBadge from "../../../components/PriorityBadge";

type Props = {
  deadline: Deadline;
};

export default function DeadlineCard({ deadline }: Props) {
  const color = PRIORITY_COLORS[deadline.priority];

  return (
    <View style={styles.card}>
      <View
        style={[
          styles.priorityLine,
          { backgroundColor: color },
        ]}
      />

      <View style={styles.content}>
        <View style={styles.top}>
          <Text style={styles.title}>
            {deadline.title}
          </Text>

          <PriorityBadge priority={deadline.priority} />
        </View>

        <Text style={styles.category}>
          {deadline.category}
        </Text>

        {deadline.description ? (
          <Text style={styles.description}>
            {deadline.description}
          </Text>
        ) : null}

        <View style={styles.bottom}>
          <Text style={styles.date}>
            {deadline.date} · {deadline.time}
          </Text>

          <Text style={styles.countdown}>
            {getCountdownLabel(deadline.date)}
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    marginHorizontal: 20,
    marginBottom: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  priorityLine: {
    width: 5,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  top: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  title: {
    fontSize: 15,
    fontWeight: "700",
    color: "#242B45",
    flex: 1,
    marginRight: 8,
  },
  category: {
    color: "#858BA0",
    marginTop: 7,
    fontSize: 12,
  },
  description: {
    color: "#858BA0",
    marginTop: 8,
    fontSize: 12,
  },
  bottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    flexWrap: "wrap",
    marginTop: 15,
    gap: 6,
  },
  date: {
    color: "#858BA0",
    fontSize: 12,
  },
  countdown: {
    color: "#5146E5",
    fontSize: 12,
    fontWeight: "700",
  },
});
