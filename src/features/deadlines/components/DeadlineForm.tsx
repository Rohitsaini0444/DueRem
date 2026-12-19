
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
  ScrollView,
} from "react-native";

import DateTimePicker from "@react-native-community/datetimepicker";

import type {
  Category,
  Priority,
  DeadlineFormData,
} from "../types/deadline.types";

import {
  CATEGORIES,
  PRIORITIES,
  PRIORITY_COLORS,
} from "../utils/deadline.constants";

import {
  formatDate,
  formatTime,
} from "../utils/deadline.utils";

import Button from "../../../components/Button";

type Props = {
  onSubmit: (data: DeadlineFormData) => void;
  onCancel: () => void;
};

export default function DeadlineForm({
  onSubmit,
  onCancel,
}: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [category, setCategory] = useState<Category>("Personal");

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(new Date());

  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert("Missing title", "Please enter a deadline title.");
      return;
    }

    onSubmit({
      title: title.trim(),
      description: description.trim(),
      date: formatDate(selectedDate),
      time: formatTime(selectedTime),
      priority,
      category,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.label}>Deadline title *</Text>

      <TextInput
        style={styles.input}
        placeholder="What do you need to do?"
        placeholderTextColor="#A0A5B5"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>

      <TextInput
        style={[styles.input, styles.description]}
        placeholder="Add some details..."
        placeholderTextColor="#A0A5B5"
        value={description}
        onChangeText={setDescription}
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.label}>Deadline date</Text>

      <TouchableOpacity
        style={styles.selector}
        onPress={() => setShowDatePicker(true)}
      >
        <Text style={styles.selectorText}>
          📅 {selectedDate.toLocaleDateString()}
        </Text>
        <Text style={styles.change}>Change</Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={selectedDate}
          mode="date"
          display="default"
          minimumDate={new Date()}
          onChange={(event, date) => {
            setShowDatePicker(false);
            if (date) setSelectedDate(date);
          }}
        />
      )}

      <Text style={styles.label}>Deadline time</Text>

      <TouchableOpacity
        style={styles.selector}
        onPress={() => setShowTimePicker(true)}
      >
        <Text style={styles.selectorText}>
          🕒 {formatTime(selectedTime)}
        </Text>
        <Text style={styles.change}>Change</Text>
      </TouchableOpacity>

      {showTimePicker && (
        <DateTimePicker
          value={selectedTime}
          mode="time"
          display="default"
          onChange={(event, time) => {
            setShowTimePicker(false);
            if (time) setSelectedTime(time);
          }}
        />
      )}

      <Text style={styles.label}>Priority</Text>

      <View style={styles.row}>
        {PRIORITIES.map((item) => {
          const selected = priority === item;
          const color = PRIORITY_COLORS[item];

          return (
            <TouchableOpacity
              key={item}
              style={[
                styles.option,
                selected && {
                  borderColor: color,
                  backgroundColor: `${color}15`,
                },
              ]}
              onPress={() => setPriority(item)}
            >
              <Text
                style={[
                  styles.optionText,
                  selected && {
                    color,
                    fontWeight: "800",
                  },
                ]}
              >
                {item}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.label}>Category</Text>

      <View style={styles.categories}>
        {CATEGORIES.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.category,
              category === item && styles.selectedCategory,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.selectedCategoryText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.actions}>
        <Button title="Save Deadline" onPress={handleSubmit} />
        <Button
          title="Cancel"
          variant="secondary"
          onPress={onCancel}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingBottom: 40,
  },
  label: {
    fontSize: 14,
    fontWeight: "700",
    color: "#242B45",
    marginTop: 20,
    marginBottom: 10,
  },
  input: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 15,
    fontSize: 14,
    color: "#242B45",
    borderWidth: 1,
    borderColor: "#ECEEF5",
  },
  description: {
    minHeight: 95,
  },
  selector: {
    backgroundColor: "#FFFFFF",
    borderRadius: 14,
    padding: 17,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ECEEF5",
  },
  selectorText: {
    color: "#242B45",
    fontSize: 14,
    fontWeight: "600",
  },
  change: {
    color: "#5146E5",
    fontWeight: "700",
    fontSize: 12,
  },
  row: {
    flexDirection: "row",
    gap: 9,
  },
  option: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#ECEEF5",
    borderRadius: 12,
    paddingVertical: 13,
    alignItems: "center",
  },
  optionText: {
    color: "#858BA0",
    fontSize: 12,
    fontWeight: "600",
  },
  categories: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  category: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#FFFFFF",
    borderWidth: 1.5,
    borderColor: "#ECEEF5",
  },
  selectedCategory: {
    backgroundColor: "#5146E515",
    borderColor: "#5146E5",
  },
  categoryText: {
    color: "#858BA0",
    fontSize: 13,
    fontWeight: "600",
  },
  selectedCategoryText: {
    color: "#5146E5",
    fontWeight: "800",
  },
  actions: {
    gap: 8,
    marginTop: 30,
  },
});
