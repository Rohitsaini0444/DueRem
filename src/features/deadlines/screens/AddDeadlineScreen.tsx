
import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from "react-native";

import DeadlineForm from "../components/DeadlineForm";
import type { DeadlineFormData } from "../types/deadline.types";

type Props = {
  onSave: (data: DeadlineFormData) => void;
  onBack: () => void;
};

export default function AddDeadlineScreen({
  onSave,
  onBack,
}: Props) {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <TouchableOpacity
          onPress={onBack}
          style={styles.backButton}
        >
          <Text style={styles.backText}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.title}>Add Deadline</Text>
      </View>

      <DeadlineForm
        onSubmit={onSave}
        onCancel={onBack}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F5F7FB",
  },
  header: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
  },
  backButton: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
  },
  backText: {
    color: "#242B45",
    fontSize: 32,
    marginTop: -5,
  },
  title: {
    fontSize: 22,
    fontWeight: "800",
    color: "#242B45",
  },
});
