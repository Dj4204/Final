// src/components/common/Header1.js
import React from "react";
import { View, Text } from "react-native";

export default function Header1({ title = "Welcome" }) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: 50, // status bar space
        paddingBottom: 25,
        backgroundColor: "#fff",
        elevation: 4, // shadow for Android
        shadowColor: "#000", // shadow for iOS
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
      }}
    >
      <Text style={{ fontSize: 25, fontWeight: "bold", color: "#333" }}>
        {title}
      </Text>
    </View>
  );
}
