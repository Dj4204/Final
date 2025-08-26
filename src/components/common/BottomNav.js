// components/common/BottomNav.js
import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function BottomNav({ navigation }) {
  return (
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-around',
      paddingVertical: 16,
      borderTopWidth: 1,
      borderColor: '#f0d9b5',
      backgroundColor: '#fff3e0',
      position: 'absolute',
      bottom: 0,
      width: '100%',
      elevation: 6,
    }}>
      <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => navigation.navigate("UserDashboard")}>
        <Ionicons name="home" size={24} color="#222" />
        <Text style={{ fontSize: 15, marginTop: 2, color: '#222', fontWeight: '600' }}>Home</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => navigation.navigate("Bookings")}>
        <Ionicons name="book" size={24} color="#222" />
        <Text style={{ fontSize: 15, marginTop: 2, color: '#222', fontWeight: '600' }}>My Bookings</Text>
      </TouchableOpacity>
      <TouchableOpacity style={{ alignItems: 'center' }} onPress={() => navigation.navigate("Profile")}>
        <Ionicons name="person" size={24} color="#222" />
        <Text style={{ fontSize: 15, marginTop: 2, color: '#222', fontWeight: '600' }}>Profile</Text>
      </TouchableOpacity>
    </View>
  );
}