// src/screens/common/Onboarding1Screen.js
import React, { useEffect } from "react";
import {
  View,
  StyleSheet,
  Platform,
  StatusBar as RNStatusBar,
  Image,
  Text,
  TouchableOpacity
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import * as NavigationBar from "expo-navigation-bar";

import CustomButton from "../../components/CustomButton"; // ✅ yahi tumhare pass hai

export default function Onboarding1Screen({ navigation }) {
  useEffect(() => {
    try {
      RNStatusBar.setHidden(true);

      if (Platform.OS === "android") {
        NavigationBar.setVisibilityAsync("hidden");
        NavigationBar.setBehaviorAsync("inset-swipe");
      }
    } catch (error) {
      console.error("❌ Onboarding1Screen useEffect error:", error);
    }
  }, []);

  const handleNext = () => {
    navigation.navigate("Onboarding2");
  };

  return (
    <>
      <RNStatusBar hidden translucent backgroundColor="transparent" />
      <View style={styles.container}>
        {/* ✅ Image */}
        <Image
          source={require("../../../assets/images/onboarding1.png")}
          style={styles.image}
        />

        {/* ✅ Text Section */}
        <View style={styles.textContainer}>
          <Text style={styles.heading}>
            🌾 बिना MaithilBhoj के Shaadi अधूरी है!
          </Text>
          <Text style={styles.subtitle}>
            मिथिला की परंपरा और स्वाद – अब एक क्लिक पर।
          </Text>
        </View>

        {/* ✅ Next Button */}
        <View style={styles.bottomButtons}>
          <CustomButton
            onPress={handleNext}
            title="Next"
            icon={<AntDesign name="arrowright" size={28} color="#fff" />}
          />
        </View>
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
    fontWeight: "700",
    color: "#DA5B1F",
    textAlign: "center",
    marginBottom: 30,
  },
  subtitle: {
    fontSize: 18,
    lineHeight: 28,
    color: "#444",
    textAlign: "center",
    paddingHorizontal: 6,
  },
  bottomButtons: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
  },
});
