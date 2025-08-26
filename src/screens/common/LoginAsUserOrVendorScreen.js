// src/screens/common/LoginAsUserOrVendor.js
import React, { useEffect } from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import AsyncStorage from "@react-native-async-storage/async-storage";
import GlassButton from "../../components/GlassButton";

export default function LoginAsUserOrVendor({ navigation }) {
  useEffect(() => {
    const checkFirstTime = async () => {
      try {
        const isRegistered = await AsyncStorage.getItem("isRegistered");
        if (isRegistered) {
          navigation.replace("Welcome"); // ✅ पहले से register किया है तो WelcomeScreen पर भेजो
        }
      } catch (error) {
        console.error("Error checking registration:", error);
      }
    };
    checkFirstTime();
  }, []);

  const handleContinueAsUser = async () => {
    try {
      await AsyncStorage.setItem("userType", "user");
      navigation.navigate("Welcome");
    } catch (error) {
      console.error("Error saving userType:", error);
    }
  };

  const handleContinueAsVendor = async () => {
    try {
      await AsyncStorage.setItem("userType", "vendor");
      navigation.navigate("Welcome");
    } catch (error) {
      console.error("Error saving userType:", error);
    }
  };

  return (
    <LinearGradient
      colors={["#0f0c29", "#302b63", "#24243e"]}
      style={styles.container}
    >
      <Text style={styles.heading}> Welcome to MaithilBhoj🙏</Text>
      <Text style={styles.subHeading}>Celebrate without Stress ✨</Text>

      <View style={styles.imageWrapper}>
        <Image
          source={require("../../../assets/images/login2.png")}
          style={styles.logo}
        />
      </View>

      <View style={styles.buttonContainer}>
        <GlassButton
          title="Continue as Guest"
          color="#00fff7"
          onPress={handleContinueAsUser}
        />
        <GlassButton
          title="Continue as Vendor"
          color="#ff00f7"
          onPress={handleContinueAsVendor}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 80,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "space-between",
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#fff",
    textAlign: "center",
    letterSpacing: 1,
  },
  subHeading: {
    fontSize: 18,
    color: "#ddd",
    marginTop: 8,
    marginBottom: 30,
    textAlign: "center",
  },
  imageWrapper: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  logo: {
    width: 280,
    height: 280,
    resizeMode: "cover",
    borderRadius: 140,
    borderWidth: 3,
    borderColor: "#fff",
  },
  buttonContainer: {
    marginBottom: 60,
    width: "100%",
    alignItems: "center",
  },
});
