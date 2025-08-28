// src/screens/user/ReviewSubmitScreen.js

import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
  Image,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Header1 from "../../components/common/Header1";
import ButtonBox from "../../components/common/ButtonBox";
import { loadDraft, clearDraft } from "../../utils/storage";
import { supabase } from "../../services/supabase";

export default function ReviewSubmitScreen({ navigation }) {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [eventDetails, setEventDetails] = useState({});
  const [preferences, setPreferences] = useState({});
  const [servicesDraft, setServicesDraft] = useState({ selectedServices: [] });
  const [contact, setContact] = useState({});
  const [servicesDetails, setServicesDetails] = useState([]); // full service objects

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const ed = await loadDraft("eventDetails");
        const pr = await loadDraft("preferences");
        const sv = await loadDraft("services");
        const ct = await loadDraft("contact");

        setEventDetails(ed || {});
        setPreferences(pr || {});
        setServicesDraft(sv || { selectedServices: [] });
        setContact(ct || {});

        // If there are selected service IDs, fetch their details from supabase
        const selectedIds = (sv && sv.selectedServices) || [];
        if (selectedIds.length > 0) {
          const { data, error } = await supabase
            .from("services")
            .select("id, name, icon_url, base_price")
            .in("id", selectedIds);

          if (error) {
            console.warn("Failed to load selected service details:", error.message);
            setServicesDetails([]);
          } else {
            // preserve original order of selectedIds
            const ordered = selectedIds
              .map((id) => data.find((d) => d.id === id))
              .filter(Boolean);
            setServicesDetails(ordered);
          }
        } else {
          setServicesDetails([]);
        }
      } catch (err) {
        console.error("Failed to load drafts:", err.message || err);
        Alert.alert("Error", "Failed to load your data for review.");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const calculateServicesTotal = () => {
    return servicesDetails.reduce((sum, s) => sum + (Number(s.base_price) || 0), 0);
  };

  const handleConfirmSubmit = () => {
    Alert.alert(
      "Submit Event",
      "Are you sure you want to submit this event? This will send your details to the admin.",
      [
        { text: "Cancel", style: "cancel" },
        { text: "Submit", style: "destructive", onPress: handleSubmit },
      ]
    );
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      // Build final payload matching your `plan_my_bhoj` columns
      const payload = {
        event_title: eventDetails.eventName || eventDetails.event_title || "",
        event_date: eventDetails.eventDate
          ? // if Date object, toISOString date part; if string assume already ISO/ readable
            typeof eventDetails.eventDate === "string"
            ? eventDetails.eventDate
            : new Date(eventDetails.eventDate).toISOString().split("T")[0]
          : null,
        event_time: eventDetails.eventTime || eventDetails.event_time || "",
        event_place: eventDetails.eventLocation || eventDetails.event_place || "",
        guests_count: preferences.guestCount || preferences.guests_count || null,
        food_preference: preferences.veg && !preferences.nonVeg
          ? "Vegetarian"
          : !preferences.veg && preferences.nonVeg
          ? "Non-Vegetarian"
          : preferences.food_preference || "",
        decoration_theme: preferences.decoration_theme || preferences.decorationTheme || "",
        budget: preferences.budget || null,
        services: JSON.stringify(servicesDetails || []),
        contact_number: contact.phone || contact.contact_number || "",
        name: contact.name || "",
        email: contact.email || "",
        whatsapp: contact.whatsapp || "",
        gender: contact.gender || "",
        created_at: new Date().toISOString(),
      };

      const { error } = await supabase.from("plan_my_bhoj").insert([payload]);

      if (error) throw error;

      // clear drafts
      await clearDraft("eventDetails");
      await clearDraft("preferences");
      await clearDraft("services");
      await clearDraft("contact");

      Alert.alert("Success", "Your event has been submitted!");
      navigation.navigate("EventDetailsScreen");
    } catch (err) {
      console.error("Submit Error:", err?.message || err);
      Alert.alert("Error", "Something went wrong while submitting. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={styles.bg}>
        <Header1 title="Review & Submit" />
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#2563eb" />
          <Text style={{ marginTop: 12 }}>Loading your details...</Text>
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={styles.bg}>
      <Header1 title="Review & Submit" />

      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Event Details Card */}
        <View style={[styles.card, styles.shadow]}>
          <Text style={styles.cardTitle}>Event Details</Text>
          <Row label="Title" value={eventDetails.eventName || eventDetails.event_title || "-"} />
          <Row
            label="Date"
            value={
              eventDetails.eventDate
                ? typeof eventDetails.eventDate === "string"
                  ? eventDetails.eventDate
                  : new Date(eventDetails.eventDate).toDateString()
                : "-"
            }
          />
          <Row label="Time" value={eventDetails.eventTime || eventDetails.event_time || "-"} />
          <Row label="Place" value={eventDetails.eventLocation || eventDetails.event_place || "-"} />
        </View>

        {/* Preferences Card */}
        <View style={[styles.card, styles.shadow]}>
          <Text style={styles.cardTitle}>Preferences</Text>
          <Row label="Guests" value={preferences.guestCount || preferences.guests_count || "-"} />
          <Row
            label="Food"
            value={
              preferences.veg && !preferences.nonVeg
                ? "Vegetarian"
                : !preferences.veg && preferences.nonVeg
                ? "Non-Vegetarian"
                : preferences.food_preference || "-"
            }
          />
          <Row label="Decoration" value={preferences.decoration_theme || preferences.decorationTheme || "-"} />
          <Row label="Budget" value={preferences.budget ? `₹ ${preferences.budget}` : "-"} />
        </View>

        {/* Services Card */}
        <View style={[styles.card, styles.shadow]}>
          <Text style={styles.cardTitle}>Selected Services</Text>

          {servicesDetails.length === 0 ? (
            <Text style={styles.muted}>No services selected</Text>
          ) : (
            servicesDetails.map((s) => (
              <View key={s.id} style={styles.serviceRow}>
                <Image source={{ uri: s.icon_url }} style={styles.serviceIcon} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.serviceName}>{s.name}</Text>
                  <Text style={styles.muted}>₹ {s.base_price}</Text>
                </View>
              </View>
            ))
          )}

          {/* Summary */}
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Services Total</Text>
            <Text style={styles.summaryValue}>₹ {calculateServicesTotal()}</Text>
          </View>
        </View>

        {/* Contact Card */}
        <View style={[styles.card, styles.shadow]}>
          <Text style={styles.cardTitle}>Contact</Text>
          <Row label="Name" value={contact.name || "-"} />
          <Row label="Phone" value={contact.phone || contact.contact_number || "-"} />
          <Row label="WhatsApp" value={contact.whatsapp || "-"} />
          <Row label="Email" value={contact.email || "-"} />
          <Row label="Gender" value={contact.gender || "-"} />
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.actionsRow}>
        <ButtonBox
          title="Back"
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        />
        <ButtonBox
          title={submitting ? "Submitting..." : "Confirm & Submit"}
          onPress={handleConfirmSubmit}
          style={styles.nextBtn}
        />
      </View>
    </LinearGradient>
  );
}

// Small Row component for label/value
function Row({ label, value }) {
  return (
    <View style={{ flexDirection: "row", marginBottom: 8 }}>
      <Text style={{ width: 120, color: "#6b7280", fontWeight: "700" }}>{label}</Text>
      <Text style={{ flex: 1, color: "#111" }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1 },
  scroll: {
    padding: 16,
    paddingBottom: 120,
  },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
    color: "#111",
  },
  muted: { color: "#6b7280" },
  shadow: {
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 4,
  },
  serviceRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#eee",
  },
  serviceIcon: {
    width: 48,
    height: 48,
    borderRadius: 10,
    marginRight: 12,
    backgroundColor: "#fff",
  },
  serviceName: { fontSize: 15, fontWeight: "700" },
  summaryRow: {
    marginTop: 12,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  summaryLabel: { color: "#6b7280", fontWeight: "700" },
  summaryValue: { fontWeight: "800", fontSize: 15 },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  backBtn: { flex: 0.45, backgroundColor: "#6b7280" },
  nextBtn: { flex: 0.45, backgroundColor: "#f59e0b" },
});
