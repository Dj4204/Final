// screens/PanchangScreen.js
import React from "react";
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { useNavigation } from "@react-navigation/native";

const panchangData = [
  { date: "23 जून 2024", day: "रवि", tithi: "पैरा", nakshatra: "रोहिणी", yog: "शुभ", festival: "-" },
  { date: "24 जून 2024", day: "सोम", tithi: "तृतीया", nakshatra: "मृगशिरा", yog: "अमृत", festival: "संकष्टी चतुर्थी" },
  { date: "25 जून 2024", day: "मंगल", tithi: "चौठ", nakshatra: "आर्द्रा", yog: "सिद्धि", festival: "-" },
  { date: "26 जून 2024", day: "बुध", tithi: "पञ्चमी", nakshatra: "पुनर्वसु", yog: "सिद्ध", festival: "-" },
  { date: "27 जून 2024", day: "गुरु", tithi: "षष्ठी", nakshatra: "पुष्य", yog: "शुभ", festival: "गुरु पूजा" },
  { date: "28 जून 2024", day: "शुक्र", tithi: "सप्तमी", nakshatra: "अश्लेषा", yog: "अमृत", festival: "-" },
  { date: "29 जून 2024", day: "शनि", tithi: "अष्टमी", nakshatra: "मघा", yog: "सिद्ध", festival: "दुर्गाष्टमी" },
  { date: "30 जून 2024", day: "रवि", tithi: "नवमी", nakshatra: "पूर्वा फाल्गुनी", yog: "शुभ", festival: "-" },
  { date: "01 जुलाई 2024", day: "सोम", tithi: "दशमी", nakshatra: "उत्तर फाल्गुनी", yog: "अमृत", festival: "-" },
  { date: "02 जुलाई 2024", day: "मंगल", tithi: "एकादशी", nakshatra: "हस्त", yog: "सिद्धि", festival: "देवशयनी एकादशी" },
];

export default function PanchangScreen() {
  const navigation = useNavigation();

  return (
    <ScrollView style={styles.container}>
      
      {/* 🔙 Back + Header Row */}
      <View style={styles.topRow}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>📅 आज का पंचांग</Text>
      </View>

      {/* Table */}
      <View style={styles.table}>
        {/* Table Header */}
        <View style={[styles.row, styles.headerRow]}>
          <Text style={[styles.cell, styles.headerCell]}>दिनांक</Text>
          <Text style={[styles.cell, styles.headerCell]}>दिन</Text>
          <Text style={[styles.cell, styles.headerCell]}>तिथि</Text>
          <Text style={[styles.cell, styles.headerCell]}>नक्षत्र</Text>
          <Text style={[styles.cell, styles.headerCell]}>योग</Text>
          <Text style={[styles.cell, styles.headerCell]}>त्योहार</Text>
        </View>

        {/* Table Body */}
        {panchangData.map((item, index) => (
          <View key={index} style={styles.row}>
            <Text style={styles.cell}>{item.date}</Text>
            <Text style={styles.cell}>{item.day}</Text>
            <Text style={styles.cell}>{item.tithi}</Text>
            <Text style={styles.cell}>{item.nakshatra}</Text>
            <Text style={styles.cell}>{item.yog}</Text>
            <Text style={styles.cell}>{item.festival}</Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff8ef", padding: 16 },
  
  // 🔝 Back + Header Row
  topRow: { flexDirection: "row", alignItems: "center", marginBottom: 20 , marginTop:30,},
  backText: { fontSize: 20, color: "#ff6f00", fontWeight: "bold", marginRight: 10 },
  heading: { fontSize: 22, fontWeight: "bold", color: "#6a1b1a",paddingLeft:50 },

  // Table
  table: { borderWidth: 1, borderColor: "#f39c12", borderRadius: 8, overflow: "hidden" },
  row: { flexDirection: "row", borderBottomWidth: 1, borderColor: "#ddd" },
  headerRow: { backgroundColor: "#ffe0b2" },
  cell: { flex: 1, padding: 8, fontSize: 14, textAlign: "center" },
  headerCell: { fontWeight: "bold", color: "#d35400" },
});
