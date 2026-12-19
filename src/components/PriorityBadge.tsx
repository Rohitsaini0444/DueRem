
import React from "react";
import { Text, StyleSheet } from "react-native";
import type { Priority } from "../features/deadlines/types/deadline.types";
import { PRIORITY_COLORS } from "../features/deadlines/utils/deadline.constants";

type Props = {
  priority: Priority;
};

export default function PriorityBadge({ priority }: Props) {
  const color = PRIORITY_COLORS[priority];

  return (
    <Text
      style={[
        styles.badge,
        {
          color,
          backgroundColor: `${color}15`,
        },
      ]}
    >
      {priority}
    </Text>
  );
}

const styles = StyleSheet.create({
  badge: {
    fontSize: 11,
    fontWeight: "700",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: "hidden",
  },
});
