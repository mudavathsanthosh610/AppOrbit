import React, { useEffect, useState } from "react";
import { SafeAreaView, View, Text, StyleSheet, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";

const API_BASE = "http://localhost:4000";

export default function App() {
  const [modules, setModules] = useState([]);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadModules() {
    const res = await fetch(API_BASE + "/modules");
    const data = await res.json();
    setModules(data);
    setLoading(false);
  }

  async function optimize() {
    const res = await fetch(API_BASE + "/optimize", { method: "POST" });
    const data = await res.json();
    setReport(data);
  }

  useEffect(() => { loadModules(); }, []);

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.header}>AppOrbit Demo</Text>

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <FlatList
          data={modules}
          keyExtractor={(item) => item.id.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.title}>{item.name}</Text>
              <Text>{item.short}</Text>
              <Text>Original: {(item.original_size / 1024 / 1024).toFixed(1)} MB</Text>
              <Text>Module: {(item.module_size / 1024 / 1024).toFixed(1)} MB</Text>
            </View>
          )}
        />
      )}

      <TouchableOpacity style={styles.button} onPress={optimize}>
        <Text style={styles.buttonText}>Run Optimization</Text>
      </TouchableOpacity>

      {report && (
        <View style={styles.report}>
          <Text style={styles.title}>Optimization Results</Text>
          <Text>Total Before: {(report.total_original / 1024 / 1024).toFixed(1)} MB</Text>
          <Text>Total After: {(report.total_optimized / 1024 / 1024).toFixed(1)} MB</Text>
          <Text>Savings: {report.savings_percent}%</Text>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f5f5f5" },
  header: { fontSize: 24, fontWeight: "700", textAlign: "center", marginBottom: 20 },
  card: { padding: 15, backgroundColor: "#fff", marginBottom: 10, borderRadius: 8 },
  title: { fontSize: 18, fontWeight: "700" },
  button: { backgroundColor: "blue", padding: 12, marginTop: 10, borderRadius: 8 },
  buttonText: { color: "#fff", textAlign: "center", fontWeight: "700" },
  report: { backgroundColor: "#fff", padding: 15, borderRadius: 8, marginTop: 20 }
});
