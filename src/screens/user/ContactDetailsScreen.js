import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
} from "react-native";
import Header1 from "../../components/common/Header1";
import ButtonBox from "../../components/common/ButtonBox";
import { saveDraft, loadDraft } from "../../utils/storage";
import { LinearGradient } from "expo-linear-gradient";

export default function ContactDetailsScreen({ navigation }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");

  const genders = ["Male", "Female", "Other"];

  useEffect(() => {
    (async () => {
      const draft = await loadDraft("contact");
      if (draft) {
        setName(draft.name || "");
        setPhone(draft.phone || "");
        setWhatsapp(draft.whatsapp || "");
        setEmail(draft.email || "");
        setGender(draft.gender || "");
      }
    })();
  }, []);

  useEffect(() => {
    saveDraft("contact", { name, phone, whatsapp, email, gender });
  }, [name, phone, whatsapp, email, gender]);

  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={{ flex: 1 }}>
      <Header1 title="Contact Details" />

      <ScrollView contentContainerStyle={styles.container}>
        {/* Name */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>Name</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            style={styles.input}
            placeholder="Enter your name"
          />
        </View>

        {/* Phone */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>Phone</Text>
          <TextInput
            value={phone}
            onChangeText={setPhone}
            style={styles.input}
            placeholder="Enter your phone"
            keyboardType="phone-pad"
          />
        </View>

        {/* WhatsApp */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>WhatsApp</Text>
          <TextInput
            value={whatsapp}
            onChangeText={setWhatsapp}
            style={styles.input}
            placeholder="Enter your WhatsApp number"
            keyboardType="phone-pad"
          />
        </View>

        {/* Email */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            placeholder="Enter your email"
            keyboardType="email-address"
          />
        </View>

        {/* Gender Dropdown */}
        <View style={styles.inputBox}>
          <Text style={styles.label}>Gender</Text>
          <View style={styles.dropdownRow}>
            {genders.map((g) => (
              <TouchableOpacity
                key={g}
                style={[
                  styles.dropdownItem,
                  gender === g && styles.dropdownSelected,
                ]}
                onPress={() => setGender(g)}
              >
                <Text
                  style={[
                    styles.dropdownText,
                    gender === g && styles.dropdownTextSelected,
                  ]}
                >
                  {g}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </ScrollView>

      {/* Buttons */}
      <View style={styles.actionsRow}>
        <ButtonBox
          title="Back"
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        />
        <ButtonBox
          title="Next"
          onPress={() => navigation.navigate("ReviewSubmitScreen")}
          style={styles.nextBtn}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    paddingBottom: 120,
  },
  inputBox: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222",
    marginBottom: 6,
  },
  input: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  dropdownRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dropdownItem: {
    flex: 1,
    marginHorizontal: 4,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ddd",
    backgroundColor: "#fff",
    alignItems: "center",
  },
  dropdownSelected: {
    backgroundColor: "#fef3c7",
    borderColor: "#f59e0b",
  },
  dropdownText: {
    fontSize: 14,
    color: "#333",
    fontWeight: "500",
  },
  dropdownTextSelected: {
    color: "#d97706",
    fontWeight: "700",
  },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  backBtn: { flex: 0.45, backgroundColor: "#6b7280" },
  nextBtn: { flex: 0.45 },
});
