import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function ServiceCard({ title, price, icon, selected, onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={[styles.card, selected && styles.cardSelected]}
      activeOpacity={0.8}
    >
      <Image source={{ uri: icon }} style={styles.icon} />
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.price}>₹{price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 12,
    borderRadius: 12,
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#e5e7eb",
  },
  cardSelected: {
    borderColor: "#2563eb",
    backgroundColor: "#eff6ff",
  },
  icon: {
    width: 48,
    height: 48,
    borderRadius: 8,
    marginRight: 14,
  },
  title: { fontSize: 16, fontWeight: "700", color: "#111" },
  price: { fontSize: 14, fontWeight: "600", color: "#555" },
});
