// src/screens/common/OnboardingScreen2.js
import React, { useEffect } from "react";
import { View, StyleSheet, Platform, StatusBar as RNStatusBar } from "react-native";
import * as NavigationBar from "expo-navigation-bar";

// ✅ Reusable Components
import CustomImage from "../../components/common/CustomImage";
import CustomText from "../../components/common/CustomText";
import CustomButton from "../../components/common/CustomButton";

export default function OnboardingScreen2({ navigation }) {
  useEffect(() => {
    try {
      RNStatusBar.setHidden(true);

      if (Platform.OS === "android") {
        NavigationBar.setVisibilityAsync("hidden");
        NavigationBar.setBehaviorAsync("inset-swipe");
      }
    } catch (error) {
      console.error("❌ OnboardingScreen2 useEffect error:", error);
    }
  }, []);

  const handleGetStarted = () => {
    try {
      navigation.navigate("TermsAndCondition"); // 🚀 Navigate Safely
    } catch (error) {
      console.error("❌ Navigation Error in Onboarding2:", error);
    }
  };

  return (
    <>
      <RNStatusBar hidden translucent backgroundColor="transparent" />
      <View style={styles.container}>
        {/* 🖼 Image */}
        <CustomImage
          source={require("../../../assets/images/onboarding2.png")}
          style={styles.image}
        />

        {/* 📝 Text */}
        <View style={styles.textContainer}>
          <CustomText style={styles.heading} text="🎉 अब भोज में कोई टेंशन नहीं!" />
          <CustomText
            style={styles.subtitle}
            text={`शादी, मुंडन, उपनयन – सबकुछ एक App से मैनेज!\nपरिवार भी खुश, मेहमान भी खुश! 😍`}
          />
        </View>

        {/* 🚀 Get Started Button */}
        <CustomButton
          title="Get Started"
          onPress={handleGetStarted}
          style={styles.getStartedBtn}
          textStyle={styles.getStartedText}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingHorizontal: 24,
    paddingTop: 40,
    paddingBottom: 40,
    justifyContent: "space-between",
    alignItems: "center",
  },
  image: {
    width: 320,
    height: 320,
    borderRadius: 20,
    resizeMode: "contain",
    marginTop: 100,
  },
  textContainer: {
    alignItems: "center",
    marginTop: -20,
    paddingHorizontal: 20,
  },
  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#FF6B00",
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "HelveticaNeue" : "sans-serif-medium",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 17,
    lineHeight: 26,
    color: "#444",
    textAlign: "center",
    fontFamily: Platform.OS === "ios" ? "Georgia" : "serif",
  },
  getStartedBtn: {
    backgroundColor: "#FF6B00",
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 30,
  },
  getStartedText: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
});
