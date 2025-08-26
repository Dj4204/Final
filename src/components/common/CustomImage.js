import React from "react";
import { Image } from "react-native";

export default function CustomImage({ source, style, resizeMode = "contain" }) {
  return <Image source={source} style={style} resizeMode={resizeMode} />;
}
