import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import VendorDashboardScreen from "../screens/vendor/VendorDashboardScreen";
import VendorRegistrationForm from "../screens/vendor/VendorRegistrationForm";

const Stack = createNativeStackNavigator();

export default function VendorNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="VendorDashboard" component={VendorDashboardScreen} />
      <Stack.Screen name="VendorRegistration" component={VendorRegistrationForm} />
    </Stack.Navigator>
  );
}
