// src/screens/user/UserDashboard.js
import React, { useRef, useState } from "react";
import { View, FlatList, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { vendors } from "../../utils/vendors";

// Reusable Components
import Header from "../../components/common/Header";
import NavTabs from "../../components/common/NavTabs";
import BottomNav from "../../components/common/BottomNav";
import CustomerCareBtn from "../../components/common/CustomerCareBtn";
import VendorCard from "../../components/Vendor/VendorCard";

export default function UserDashboardScreen({ navigation }) {
  const scaleAnim = useRef({}).current;
  const [activeTab, setActiveTab] = useState("Home");

  vendors.forEach(v => {
    if (!scaleAnim[v.id]) scaleAnim[v.id] = new Animated.Value(1);
  });

  const handleCardPress = (id) => {
    Animated.spring(scaleAnim[id], {
      toValue: 1.15,
      friction: 4,
      tension: 40,
      useNativeDriver: true,
    }).start(() => {
      setTimeout(() => {
        Animated.spring(scaleAnim[id], {
          toValue: 1,
          friction: 4,
          tension: 40,
          useNativeDriver: true,
        }).start();
      }, 300);
    });
  };

  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={{ flex: 1 }}>
      {/* Header */}
      <Header title="MaithilBhoj" onBell={() => navigation.navigate("Notification")} />

      {/* Tabs */}
      <NavTabs navigation={navigation} />

      {/* Vendor Grid */}
      <FlatList
        data={vendors}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <VendorCard
            item={item}
            scaleAnim={scaleAnim[item.id]}
            onPressCard={() => handleCardPress(item.id)}
            onPressDetails={() =>
              navigation.navigate("VendorDetails", { vendor: item })
            }
          />
        )}
        numColumns={2}
        contentContainerStyle={{ paddingHorizontal: 15, paddingBottom: 100 }}
      />

      {/* Bottom Navigation */}
      <BottomNav navigation={navigation} />

      {/* Customer Care Floating Btn */}
      <CustomerCareBtn onPress={() => navigation.navigate("CustomerCare")} />
    </LinearGradient>
  );
}