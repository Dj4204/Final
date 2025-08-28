// src/screens/user/PreferencesScreen.js

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Platform,
  Alert,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header1 from "../../components/common/Header1";
import CheckBox from "../../components/common/CheckBox";
import ButtonBox from "../../components/common/ButtonBox";
import { saveDraft, loadDraft } from "../../utils/storage";
import { Picker } from "@react-native-picker/picker";

export default function PreferencesScreen({ navigation }) {
  const [veg, setVeg] = useState(false);
  const [nonVeg, setNonVeg] = useState(false);
  const [timePref, setTimePref] = useState("");
  const [guestCount, setGuestCount] = useState(50);

  // Load Draft
  useEffect(() => {
    (async () => {
      try {
        const draft = await loadDraft("preferences");
        if (draft) {
          setVeg(draft.veg || false);
          setNonVeg(draft.nonVeg || false);
          setTimePref(draft.timePref || "");
          setGuestCount(draft.guestCount || 50);
        }
      } catch (err) {
        Alert.alert("Error", "Failed to load preferences");
      }
    })();
  }, []);

  // Save Draft
  useEffect(() => {
    try {
      saveDraft("preferences", { veg, nonVeg, timePref, guestCount });
    } catch (err) {
      console.log("Save draft failed", err);
    }
  }, [veg, nonVeg, timePref, guestCount]);

  // Guest count logic
  const adjustGuest = (delta) => {
    setGuestCount((prev) => Math.max(0, prev + delta));
  };

  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={{ flex: 1 }}>
      <Header1 title="Preferences" />

      <View style={styles.screen}>
        <ScrollView contentContainerStyle={styles.scroll}>
          <View style={[styles.card, styles.shadow]}>
            {/* Food preference */}
            <Text style={styles.fieldLabel}>Food Preference</Text>
            <CheckBox label="Vegetarian" value={veg} onValueChange={setVeg} />
            <CheckBox
              label="Non-Vegetarian"
              value={nonVeg}
              onValueChange={setNonVeg}
            />

            {/* Time of Event */}
            <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
              Preferred Time
            </Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={timePref}
                onValueChange={(val) => setTimePref(val)}
                style={styles.picker}
              >
                <Picker.Item label="Select Time" value="" />
                <Picker.Item label="Morning" value="morning" />
                <Picker.Item label="Evening" value="evening" />
                <Picker.Item label="Night" value="night" />
              </Picker>
            </View>

            {/* Guest Count */}
            <Text style={[styles.fieldLabel, { marginTop: 14 }]}>
              Guest Count
            </Text>
            <View style={styles.guestRow}>
              <TouchableOpacity
                style={styles.guestBtn}
                onPress={() => adjustGuest(-10)}
              >
                <Text style={styles.guestBtnText}>-10</Text>
              </TouchableOpacity>

              <Text style={styles.guestText}>{guestCount}</Text>

              <TouchableOpacity
                style={styles.guestBtn}
                onPress={() => adjustGuest(10)}
              >
                <Text style={styles.guestBtnText}>+10</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Buttons */}
          <View style={styles.actionsRow}>
            <ButtonBox
              title="Back"
              onPress={() => navigation.goBack()}
              style={styles.backBtn}
            />
            <ButtonBox
              title="Next"
              onPress={() => navigation.navigate("ServicesSelectionScreen")}
              style={styles.nextBtn}
            />
          </View>
        </ScrollView>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { padding: 16, paddingBottom: 40 },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginTop: 30,
  },
  pickerWrap: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fafafa",
    marginBottom: 16,
  },
  picker: { height: 48, color: "#333" },
  fieldLabel: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4b5563",
    marginBottom: 6,
  },
  guestRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 8,
  },
  guestBtn: {
    backgroundColor: "#2563eb",
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 16,
  },
  guestBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  guestText: { fontSize: 18, fontWeight: "800", color: "#111" },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 22,
  },
  backBtn: { flex: 0.45, backgroundColor: "#6b7280" },
  nextBtn: { flex: 0.45, backgroundColor: "#2563eb" },
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 10,
      },
      android: { elevation: 6 },
    }),
  },
});
