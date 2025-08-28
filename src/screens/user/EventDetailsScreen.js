// src/screens/user/EventDetailsScreen.js

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Platform,
  ScrollView,
  Alert,
  TouchableOpacity,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header1 from "../../components/common/Header1";
import InputBox from "../../components/common/InputBox";
import ButtonBox from "../../components/common/ButtonBox";
import { saveDraft, loadDraft } from "../../utils/storage";
import { Picker } from "@react-native-picker/picker";
import DateTimePicker from "@react-native-community/datetimepicker";

export default function EventDetailsScreen({ navigation }) {
  const [eventName, setEventName] = useState("");
  const [eventDate, setEventDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [eventLocation, setEventLocation] = useState("");

  // Load Draft
  useEffect(() => {
    (async () => {
      try {
        const draft = await loadDraft("eventDetails");
        if (draft) {
          setEventName(draft.eventName || "");
          setEventDate(draft.eventDate ? new Date(draft.eventDate) : new Date());
          setEventLocation(draft.eventLocation || "");
        }
      } catch (err) {
        Alert.alert("Error", "Failed to load draft");
      }
    })();
  }, []);

  // Save Draft
  useEffect(() => {
    try {
      saveDraft("eventDetails", { eventName, eventDate, eventLocation });
    } catch (err) {
      console.log("Save draft failed", err);
    }
  }, [eventName, eventDate, eventLocation]);

  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={{ flex: 1 }}>
      {/* Header without back button */}
      <Header1 title="Event Details" />

      <View style={styles.screen}>
        <ScrollView contentContainerStyle={styles.scroll}>
          {/* Section Label */}
          <Text style={styles.sectionLabel}>Event Information</Text>

          {/* Card */}
          <View style={[styles.card, styles.shadow]}>
            {/* Event Type */}
            <Text style={styles.fieldLabel}>Type of Event</Text>
            <View style={styles.pickerWrap}>
              <Picker
                selectedValue={eventName}
                onValueChange={(val) => setEventName(val)}
                style={styles.picker}
              >
                <Picker.Item label="Select Event Type" value="" />
                <Picker.Item label="Shaadi" value="shaadi" />
                <Picker.Item label="Mundan" value="mundan" />
                <Picker.Item label="Upanayan" value="upanayan" />
                <Picker.Item label="Birthday" value="birthday" />
              </Picker>
            </View>

            {/* Event Date */}
            <TouchableOpacity onPress={() => setShowDatePicker(true)}>
              <InputBox
                label="Event Date"
                value={eventDate.toDateString()}
                editable={false}
                pointerEvents="none"
              />
            </TouchableOpacity>
            {showDatePicker && (
              <DateTimePicker
                value={eventDate}
                mode="date"
                display={Platform.OS === "ios" ? "spinner" : "calendar"}
                onChange={(ev, selected) => {
                  setShowDatePicker(false);
                  if (selected) setEventDate(selected);
                }}
              />
            )}

            {/* Location */}
            <InputBox
              label="Location"
              placeholder="Village, Block, District, Pincode"
              value={eventLocation}
              onChangeText={setEventLocation}
            />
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
              onPress={() => navigation.navigate("PreferencesScreen")}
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
  sectionLabel: {
    fontSize: 20,
    fontWeight: "800",
    color: "#333",
    marginLeft: 8,
    marginTop: 20, // थोड़ा और नीचे card को shift करने के लिए
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 18,
    marginTop: 20, // card नीचे shift
  },
  pickerWrap: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    backgroundColor: "#fafafa",
    marginBottom: 18,
  },
  picker: { height: 52, color: "#333", fontSize: 16 },
  fieldLabel: {
    fontSize: 16,
    fontWeight: "600",
    color: "#4b5563",
    marginBottom: 8,
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 26,
  },
  backBtn: { flex: 0.30, backgroundColor: "#6b7280" },
  nextBtn: { flex: 0.30, backgroundColor: "#2563eb" },
  shadow: {
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 6 },
        shadowRadius: 12,
      },
      android: { elevation: 6 },
    }),
  },
});
