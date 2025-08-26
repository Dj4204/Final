import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthNavigator from "./AuthNavigator";
import UserNavigator from "./UserNavigator";
import VendorNavigator from "./VendorNavigator";

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Auth flow (Login, Register, Onboarding, etc.) */}
      <Stack.Screen name="Auth" component={AuthNavigator} />

      {/* User flow */}
      <Stack.Screen name="User" component={UserNavigator} />

      {/* Vendor flow */}
      <Stack.Screen name="Vendor" component={VendorNavigator} />
    </Stack.Navigator>
  );
}
