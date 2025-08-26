import React from "react";
import { Text } from "react-native";

export default function CustomText({ text, style, numberOfLines }) {
  return (
    <Text style={style} numberOfLines={numberOfLines}>
      {text}
    </Text>
  );
}
