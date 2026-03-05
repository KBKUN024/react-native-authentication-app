import { useState } from "react";
import { View, Text, TextInput, StyleSheet } from "react-native";
export function Input({
  label,
  keyboardType,
  secure,
  onUpdateValue,
  value,
  isInvalid,
  otherProps,
}: {
  label: string;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  secure?: boolean;
  onUpdateValue: (value: string) => void;
  value: string;
  isInvalid?: boolean;
  otherProps?: object;
}) {
  return (
    <View style={styles.inputContainer}>
      <Text style={[styles.label, isInvalid && styles.invalidLabel]}>
        {label}
      </Text>
      <TextInput
        style={[styles.input, isInvalid && styles.invalidInput]}
        autoCapitalize="none"
        keyboardType={keyboardType}
        secureTextEntry={secure}
        onChangeText={onUpdateValue}
        value={value}
        {...otherProps}
      />
      {isInvalid && <Text style={styles.errorText}>Invalid input</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  input: {
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
    paddingVertical: 4,
    marginVertical: 8,
  },
  invalidInput: {
    borderBottomColor: "red",
  },
  errorText: {
    color: "red",
    fontSize: 12,
  },
  inputContainer: {
    marginVertical: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: "bold",
  },
  invalidLabel: {
    color: "red",
  },
});
