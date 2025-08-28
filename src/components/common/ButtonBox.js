// COMPONENT: ButtonBox.js
import React from "react";
import { Pressable, Text, StyleSheet } from "react-native";


export default function ButtonBox({ title = "Button", onPress, style }) {
return (
<Pressable style={[styles.btn, style]} onPress={onPress} android_ripple={{ color: '#00000010' }}>
<Text style={styles.text}>{title}</Text>
</Pressable>
);
}


const styles = StyleSheet.create({
btn: {
height: 48,
borderRadius: 12,
backgroundColor: '#0ea5e9',
justifyContent: 'center',
alignItems: 'center',
paddingHorizontal: 18,
},
text: { color: '#fff', fontWeight: '700',fontSize:18 },
});