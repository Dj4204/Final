import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserDashboardScreen from "../screens/user/UserDashboardScreen";
import BookingFormScreen from "../screens/user/BookingFormScreen";
import VendorListScreen from "../screens/user/VendorListScreen";
import VendorDetailScreen from "../screens/user/VendorDetailScreen";

const Stack = createNativeStackNavigator();

export default function UserNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UserDashboard" component={UserDashboardScreen} />
      <Stack.Screen name="BookingForm" component={BookingFormScreen} />
      <Stack.Screen name="VendorList" component={VendorListScreen} />
      <Stack.Screen name="VendorDetail" component={VendorDetailScreen} />
    </Stack.Navigator>
  );
}
