import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Platform,
  StatusBar as RNStatusBar,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";
import * as NavigationBar from "expo-navigation-bar";

// ✅ Reusable Image Component
const AppImage = ({ source, style }) => {
  try {
    return <Image source={source} style={style} />;
  } catch (error) {
    console.warn("Image load error:", error);
    return (
      <View style={[style, { justifyContent: "center", alignItems: "center" }]}>
        <Text style={{ color: "red" }}>Image not found</Text>
      </View>
    );
  }
};

// ✅ Reusable Button Component
const AppButton = ({ onPress, icon, size = 38, color = "#007AFF" }) => (
  <TouchableOpacity onPress={onPress}>
    <AntDesign name={icon} size={size} color={color} />
  </TouchableOpacity>
);

export default function WelcomeScreen({ navigation }) {
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      RNStatusBar.setHidden(true);

      if (Platform.OS === "android") {
        NavigationBar.setVisibilityAsync("hidden").catch(console.warn);
        NavigationBar.setBehaviorAsync("inset-swipe").catch(console.warn);
      }
    } catch (err) {
      console.warn("StatusBar/NavBar error:", err);
      setError(err.message);
    }
  }, []);

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorText}>Something went wrong ⚠️</Text>
        <Text style={styles.errorSub}>{error}</Text>
      </View>
    );
  }

  return (
    <>
      <RNStatusBar hidden translucent backgroundColor="transparent" />
      <View style={styles.container}>
        {/* ✅ Reusable Image */}
        <AppImage
          source={require("../../../assets/images/Welcome.jpg")}
          style={styles.image}
        />

        <View style={styles.textContainer}>
          <Text style={styles.heading}>Welcome to MaithilBhoj</Text>
          <Text style={styles.subtitle}>
            अब हर भोज की शुरुआत – MaithilBhoj App से! ❤
          </Text>
        </View>

        {/* ✅ Reusable Button */}
        <View style={styles.bottomButtons}>
          <AppButton
            onPress={() => navigation.navigate("Onboarding1")}
            icon="arrowright"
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
    paddingTop: 30,
    paddingBottom: 40,
    justifyContent: "space-between",
    alignItems: "center",
  },
  image: {
    width: 340,
    height: 340,
    borderRadius: 20,
    resizeMode: "contain",
    marginTop: 150,
  },
  textContainer: {
    alignItems: "center",
    marginTop: -10,
    paddingHorizontal: 12,
  },
  heading: {
    fontSize: 33,
    fontWeight: "bold",
    color: "#222",
    textAlign: "center",
  },
  subtitle: {
    fontSize: 18,
    color: "#e67e22",
    textAlign: "center",
    marginTop: 10,
    lineHeight: 26,
  },
  bottomButtons: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "flex-end",
    alignItems: "center",
    marginBottom: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff3f3",
  },
  errorText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "red",
  },
  errorSub: {
    fontSize: 14,
    color: "#444",
    marginTop: 8,
    textAlign: "center",
    paddingHorizontal: 20,
  },
});
