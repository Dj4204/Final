// src/components/vendor/VendorCard.js
import React from "react";
import { View, Text, TouchableOpacity, Image, Animated } from "react-native";

export default function VendorCard({ item, scaleAnim, onPressCard, onPressDetails }) {
  return (
    <Animated.View style={{
      flex: 1,
      backgroundColor: '#fff',
      margin: 8,
      borderRadius: 16,
      alignItems: 'center',
      paddingVertical: 18,
      paddingHorizontal: 10,
      elevation: 5,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 3 },
      shadowOpacity: 0.15,
      shadowRadius: 6,
      borderWidth: 2,
      borderColor: '#000',
      transform: [{ scale: scaleAnim }]
    }}>
      <TouchableOpacity activeOpacity={0.85} onPress={onPressCard} style={{ alignItems: 'center' }}>
        <Image source={item.icon} style={{
          width: 120, height: 120, borderRadius: 60,
          borderWidth: 2.5, borderColor: '#f39c12',
          marginBottom: 12
        }} />
        <Text style={{ fontSize: 22, fontWeight: "700", color: "#222", marginBottom: 8 }}>
          {item.title}
        </Text>
        <TouchableOpacity
          style={{ backgroundColor: '#e67e22', paddingVertical: 7, paddingHorizontal: 18, borderRadius: 20 }}
          onPress={onPressDetails}
        >
          <Text style={{ color: "#fff", fontWeight: "700", fontSize: 16 }}>View More</Text>
        </TouchableOpacity>
      </TouchableOpacity>
    </Animated.View>
  );
}