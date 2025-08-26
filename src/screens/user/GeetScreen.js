// App.js (GeetScreen)
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  StatusBar,
} from "react-native";
import { Picker } from "@react-native-picker/picker";
import { useNavigation } from "@react-navigation/native";
import 'react-native-url-polyfill/auto';
import { createClient } from "@supabase/supabase-js";

// 🔑 Replace with your keys
const supabaseUrl = "https://cgxnyihdtqikczidbzcd.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNneG55aWhkdHFpa2N6aWRiemNkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTUxMDM3NzUsImV4cCI6MjA3MDY3OTc3NX0.YIhSBA_ysqDhMScHmgsk99m4SXH-pjPZw3tjKADMCp8";
const supabase = createClient(supabaseUrl, supabaseKey);

export default function GeetScreen() {
  const navigation = useNavigation();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [results, setResults] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);

  // 🔍 Search from Supabase
  const handleSearch = async (searchText = query) => {
    setLoading(true);

    let q = supabase.from("songs").select("*");

    if (searchText) {
      q = q.or(
        `title.ilike.%${searchText}%,title_en.ilike.%${searchText}%`
      );
    }

    if (selectedCategory) {
      q = q.eq("category", selectedCategory);
    }

    const { data, error } = await q.limit(20);
    if (error) console.log("Error:", error);
    else setResults(data);

    setLoading(false);
  };

  // ✨ Suggestions
  const handleInputChange = async (text) => {
    setQuery(text);

    if (text.length === 0) {
      setSuggestions([]);
      return;
    }

    let { data } = await supabase
      .from("songs")
      .select("title, title_en")
      .or(`title.ilike.%${text}%,title_en.ilike.%${text}%`)
      .limit(5);

    if (data) setSuggestions(data);
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden />

      {/* 🔙 Back + Heading in one row */}
      <View style={styles.headerRow}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("UserDashboard")}
        >
          <Text style={styles.backText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.heading}>🔍 गीत / मंत्र खोजें</Text>
      </View>

      <TextInput
        style={styles.input}
        placeholder='e.g. "गणेश आरती" / "Ganesh Aarti"'
        value={query}
        onChangeText={handleInputChange}
      />

      {/* Suggestion List */}
      {suggestions.length > 0 && (
        <View style={styles.suggestionBox}>
          {suggestions.map((s, idx) => (
            <TouchableOpacity
              key={idx}
              onPress={() => {
                setQuery(s.title);
                handleSearch(s.title);
                setSuggestions([]);
              }}
            >
              <Text style={styles.suggestionItem}>
                {s.title} ({s.title_en})
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      <TouchableOpacity style={styles.button} onPress={() => handleSearch()}>
        <Text style={styles.buttonText}>Search</Text>
      </TouchableOpacity>

      <View style={styles.pickerBox}>
        <Picker
          selectedValue={selectedCategory}
          onValueChange={(itemValue) => setSelectedCategory(itemValue)}
        >
          <Picker.Item label="🧩 Category Filter" value="" />
          <Picker.Item label="🚩 आरती" value="आरती" />
          <Picker.Item label="📿 मंत्र" value="मंत्र" />
          <Picker.Item label="🎵 विवाह गीत" value="विवाह गीत" />
          <Picker.Item label="🧒🏻 उपनयन गीत" value="उपनयन गीत" />
          <Picker.Item label="🙏 पिंडदान मंत्र" value="पिंडदान मंत्र" />
          <Picker.Item label="⚱ श्राद्ध मंत्र" value="श्राद्ध मंत्र" />
          <Picker.Item label="🪔 पर्व गीत" value="पर्व गीत" />
        </Picker>
      </View>

      <ScrollView style={styles.resultBox}>
        {loading ? (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            ⏳ Loading...
          </Text>
        ) : results.length > 0 ? (
          results.map((item) => (
            <View key={item.id} style={styles.card}>
              <Text style={styles.resultTitle}>{item.title}</Text>
              <Text style={styles.resultCategory}>
                ({item.title_en} · {item.category})
              </Text>
              <Text style={styles.resultText}>{item.content}</Text>
            </View>
          ))
        ) : (
          <Text style={{ textAlign: "center", marginTop: 20 }}>
            🙏 कृपया खोज करें
          </Text>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff8ef", padding: 20, paddingTop: 50 },

  // header row
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  heading: {
    fontSize: 22,
    fontWeight: "bold",
    marginLeft: 10,
    color: "#6a1b1a",
  },

  input: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    padding: 10,
    fontSize: 16,
    backgroundColor: "#fff",
    marginBottom: 5,
  },

  button: {
    backgroundColor: "#ff6f00",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  buttonText: { color: "#fff", fontSize: 16, fontWeight: "600" },

  pickerBox: {
    borderWidth: 1,
    borderColor: "#aaa",
    borderRadius: 10,
    overflow: "hidden",
    marginBottom: 20,
  },

  resultBox: {
    flex: 1,
    backgroundColor: "#fffdf8",
    borderRadius: 10,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  card: {
    marginBottom: 20,
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 2,
  },
  resultTitle: { fontSize: 18, fontWeight: "bold", color: "#6a1b1a" },
  resultCategory: {
    fontSize: 14,
    fontStyle: "italic",
    color: "#888",
    marginBottom: 5,
  },
  resultText: { fontSize: 20, color: "#333", lineHeight: 26 },

  suggestionBox: {
    backgroundColor: "#fff",
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    marginBottom: 10,
  },
  suggestionItem: {
    padding: 10,
    fontSize: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
  },

  backButton: {
    paddingVertical: 5,
    paddingHorizontal: 5,
  },
  backText: { fontSize: 22, color: "#ff6f00", fontWeight: "700" },
});
