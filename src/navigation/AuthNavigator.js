// src/navigation/AuthNavigator.js
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Common Screens
import LoginAsUserOrVendorScreen from "../screens/common/LoginAsUserOrVendorScreen";
import LoginScreen from "../screens/common/LoginScreen";
import RegisterScreen from "../screens/common/RegisterScreen";
import Onboarding1Screen from "../screens/common/Onboarding1Screen";
import Onboarding2Screen from "../screens/common/Onboarding2Screen";
import TermsAndConditionScreen from "../screens/common/TermsAndConditionScreen";
import WelcomeScreen from "../screens/common/WelcomeScreen";
import CustomerCareScreen from "../screens/common/CustomerCareScreen";
// import OfflineScreen from "../screens/common/OfflineScreen";

// User Screens
// import BookingFormScreen from "../screens/user/BookingFormScreen";
import GeetScreen from "../screens/user/GeetScreen";
// import MyBookingScreen from "../screens/user/MyBookingScreen";
import PanchangScreen from "../screens/user/PanchangScreen";
// import PaymentHistoryScreen from "../screens/user/PaymentHistoryScreen";
// import PaymentScreen from "../screens/user/PaymentScreen";
// import PlanMyBhojScreen from "../screens/user/PlanMyBhojScreen";
// import ProfileScreen from "../screens/user/ProfileScreen";
import UserDashboardScreen from "../screens/user/UserDashboardScreen";
// import VendorDetailScreen from "../screens/user/VendorDetailScreen";
// import VendorListScreen from "../screens/user/VendorListScreen";

// 📌 New User Flow Screens (Plan My Bhoj form flow)
import EventDetailsScreen from "../screens/user/EventDetailsScreen";
import PreferencesScreen from "../screens/user/PreferencesScreen";
import ServicesSelectionScreen from "../screens/user/ServicesSelectionScreen";
import ContactDetailsScreen from "../screens/user/ContactDetailsScreen";
import ReviewSubmitScreen from "../screens/user/ReviewSubmitScreen";

// Vendor Screens
// import VendorForm from "../screens/vendor/VendorForm";
// import VendorDashboard from "../screens/vendor/VendorDashboard";

const Stack = createNativeStackNavigator();

export default function AuthNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {/* Common */}
      <Stack.Screen name="LoginAs" component={LoginAsUserOrVendorScreen} />
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Onboarding1" component={Onboarding1Screen} />
      <Stack.Screen name="Onboarding2" component={Onboarding2Screen} />
      <Stack.Screen name="TermsAndCondition" component={TermsAndConditionScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="CustomerCare" component={CustomerCareScreen} />
      {/* <Stack.Screen name="Offline" component={OfflineScreen} /> */}

      {/* User */}
      <Stack.Screen name="UserDashboard" component={UserDashboardScreen} />
      {/* <Stack.Screen name="BookingForm" component={BookingFormScreen} /> */}
      <Stack.Screen name="Geet" component={GeetScreen} />
      {/* <Stack.Screen name="MyBooking" component={MyBookingScreen} /> */}
      <Stack.Screen name="Panchang" component={PanchangScreen} />
      {/* <Stack.Screen name="PaymentHistory" component={PaymentHistoryScreen} />
      <Stack.Screen name="Payment" component={PaymentScreen} />
      <Stack.Screen name="PlanMyBhoj" component={PlanMyBhojScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="VendorDetail" component={VendorDetailScreen} />
      <Stack.Screen name="VendorList" component={VendorListScreen} />  */}

      {/* 📌 New Plan My Bhoj Flow */}
      <Stack.Screen name="EventDetails" component={EventDetailsScreen} />
      <Stack.Screen name="PreferencesScreen" component={PreferencesScreen} />
      <Stack.Screen name="ServicesSelectionScreen" component={ServicesSelectionScreen} />
      <Stack.Screen name="ContactDetailsScreen" component={ContactDetailsScreen} />
      <Stack.Screen name="ReviewSubmitScreen" component={ReviewSubmitScreen} />

      {/* Vendor */}
      {/* <Stack.Screen name="VendorForm" component={VendorForm} /> */}
      {/* <Stack.Screen name="VendorDashboard" component={VendorDashboard} /> */}
    </Stack.Navigator>
  );
}
