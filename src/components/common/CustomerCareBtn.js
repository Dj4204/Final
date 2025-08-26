// components/common/CustomerCareBtn.js
import React from "react";
import { TouchableOpacity, Image } from "react-native";

export default function CustomerCareBtn({ navigation }) {
  return (
    <TouchableOpacity
      style={{
        position: 'absolute',
        bottom: 90,
        right: 20,
        backgroundColor: '#fff',
        borderRadius: 50,
        borderWidth: 1,
        borderColor: '#f9f9f9ff',
        padding: 8,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
      }}
      onPress={() => navigation.navigate("CustomerCare")}
    >
      <Image
        source={require("../../../assets/images/customerservice.png")}
        style={{ width: 55, height: 55 }}
      />
    </TouchableOpacity>
  );
}