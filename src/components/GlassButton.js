// src/components/GlassButton.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function GlassButton({ title, onPress, color = "#00fff7" }) {
  return (
    <TouchableOpacity
      style={[styles.glassButton, { borderColor: color }]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  glassButton: {
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingVertical: 14,
    borderRadius: 30,
    borderWidth: 1,
    width: "80%",
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: {
    color: "#fff",
    fontSize: 20,
    fontWeight: "600",
  },
});
