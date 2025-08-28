// components/common/NavTabs.js
import React from "react";
import { ScrollView, TouchableOpacity, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const tabs = [
  { name: 'Geet', icon: 'musical-notes', screen: "Geet" },
  { name: 'Panchang', icon: 'calendar', screen: "Panchang" },
  { name: 'Plan My Bhoj', icon: 'calculator', screen: "EventDetails" },
];

export default function NavTabs({ navigation }) {
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ paddingHorizontal: 10, paddingVertical: 6, marginBottom: 6 }}>
      {tabs.map((tab, i) => (
        <TouchableOpacity
          key={i}
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: '#fff',
            paddingHorizontal: 18,
            paddingVertical: 10,
            borderRadius: 24,
            marginRight: 10,
            borderWidth: 1,
            borderColor: '#f39c12',
            minHeight: 40,
            shadowColor: '#000',
            shadowOffset: { width: 0, height: 3 },
            shadowOpacity: 0.2,
            shadowRadius: 4,
            elevation: 5,
          }}
          onPress={() => navigation.navigate(tab.screen)}
        >
          <Ionicons name={tab.icon} size={20} color="#444" />
          <Text style={{ fontWeight: "700", color: "#d35400", marginLeft: 5, fontSize: 18 }}>
            {tab.name}
          </Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}