
import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  ActivityIndicator,
} from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary";
  loading?: boolean;
  disabled?: boolean;
};

export default function Button({
  title,
  onPress,
  variant = "primary",
  loading = false,
  disabled = false,
}: Props) {
  const primary = variant === "primary";

  return (
    <TouchableOpacity
      style={[
        styles.button,
        primary ? styles.primary : styles.secondary,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
    >
      {loading ? (
        <ActivityIndicator color={primary ? "#FFFFFF" : "#5146E5"} />
      ) : (
        <Text
          style={[
            styles.text,
            primary ? styles.primaryText : styles.secondaryText,
          ]}
        >
          {title}
        </Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 16,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  primary: {
    backgroundColor: "#5146E5",
  },
  secondary: {
    backgroundColor: "#FFFFFF",
  },
  disabled: {
    opacity: 0.5,
  },
  text: {
    fontSize: 15,
    fontWeight: "800",
  },
  primaryText: {
    color: "#FFFFFF",
  },
  secondaryText: {
    color: "#5146E5",
  },
});
