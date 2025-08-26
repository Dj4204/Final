// components/common/Header.js
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Header({ navigation, title = "MaithilBhoj" }) {
  return (
    <View style={{
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      paddingHorizontal: 20,
      paddingTop: 35,
      paddingBottom: 6
    }}>
      <Text style={{
        fontSize: 34,
        fontWeight: "900",
        letterSpacing: 1,
        color: "#d05213ff"
      }}>
        {title}
      </Text>

      <TouchableOpacity onPress={() => navigation.navigate("Notification")}>
        <Ionicons name="notifications" size={26} color="#222" />
      </TouchableOpacity>
    </View>
  );
}