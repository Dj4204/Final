import React, { useEffect, useState } from "react";
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Text,
  Image,
} from "react-native";
import Header1 from "../../components/common/Header1";
import ButtonBox from "../../components/common/ButtonBox";
import { saveDraft, loadDraft } from "../../utils/storage";
import { supabase } from "../../services/supabase";
import { LinearGradient } from "expo-linear-gradient";

export default function ServicesSelectionScreen({ navigation }) {
  const [services, setServices] = useState([]);
  const [selectedServices, setSelectedServices] = useState([]);

  useEffect(() => {
    (async () => {
      const draft = await loadDraft("services");
      if (draft) setSelectedServices(draft.selectedServices || []);
    })();

    // Fetch services from supabase
    (async () => {
      try {
        const { data, error } = await supabase
          .from("services")
          .select("id, name, icon_url, base_price")
          .eq("is_active", true)
          .order("id");
        if (error) throw error;
        setServices(data || []);
      } catch (err) {
        console.error("Error fetching services:", err.message);
      }
    })();
  }, []);

  useEffect(() => {
    saveDraft("services", { selectedServices });
  }, [selectedServices]);

  const toggleService = (id) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    );
  };

  return (
    <LinearGradient colors={["#ffecd2", "#fcb69f"]} style={{ flex: 1 }}>
      <Header1 title="Select Services" />

      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.grid}>
          {services.map((service) => {
            const selected = selectedServices.includes(service.id);
            return (
              <TouchableOpacity
                key={service.id}
                style={[styles.card, selected && styles.cardSelected]}
                onPress={() => toggleService(service.id)}
                activeOpacity={0.85}
              >
                <LinearGradient
                  colors={["#f59e0b", "#fbbf24", "#fde68a"]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.iconBorder}
                >
                <Image source={{ uri: service.icon_url }} style={styles.icon} />
                </LinearGradient>

                <Text style={styles.name}>{service.name}</Text>
                <Text style={styles.price}>₹ {service.base_price}</Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>

      <View style={styles.actionsRow}>
        <ButtonBox
          title="Back"
          onPress={() => navigation.goBack()}
          style={styles.backBtn}
        />
        <ButtonBox
          title="Next"
          onPress={() => navigation.navigate("ContactDetailsScreen")}
          style={styles.nextBtn}
        />
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  scroll: { padding: 14, paddingBottom: 100 },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 3,
  },
  cardSelected: {
    backgroundColor: "#fff7ed", // हल्का सा premium feel
    borderWidth: 2,
    borderColor: "#f59e0b",
  },
  iconBorder: {
    width: 105,
    height: 105,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
    padding: 3, // glowing border jaisa effect
  },
  icon: {
    width: 100,
    height: 100,
    borderRadius: 50,
    resizeMode: "cover",
    backgroundColor: "#fff",
  },
  name: {
    fontSize: 16,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
  },
  price: { fontSize: 14, color: "#555", marginTop: 4 },
  actionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 16,
  },
  backBtn: { flex: 0.45, backgroundColor: "#6b7280" },
  nextBtn: { flex: 0.45 },
});
