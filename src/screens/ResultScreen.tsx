import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function ResultScreen() {
  const { data } = useLocalSearchParams();
  const router = useRouter();

  const result = JSON.parse(data as string);

  const getGrade = () => {
    if (result.score >= 90) return "EXCELLENT";
    if (result.score >= 70) return "GOOD";
    if (result.score >= 50) return "AVERAGE";
    return "NEEDS IMPROVEMENT";
  };

  const getGradeColor = () => {
    if (result.score >= 90) return "#4CAF50";
    if (result.score >= 70) return "#2196F3";
    if (result.score >= 50) return "#FFC107";
    return "#F44336";
  };

  return (
    <View style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.title}>Training Result</Text>
        <Text style={[styles.grade, { color: getGradeColor() }]}>
          {getGrade()}
        </Text>
      </View>

      {/* SCORE CARD */}
      <View style={styles.card}>
        <Text style={styles.label}>Final Score</Text>
        <Text style={styles.score}>{result.score}</Text>
      </View>

      {/* METRICS */}
      <View style={styles.metricsContainer}>
        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{result.accuracy}%</Text>
          <Text style={styles.metricLabel}>Accuracy</Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{result.wrong}</Text>
          <Text style={styles.metricLabel}>Wrong Picks</Text>
        </View>

        <View style={styles.metricBox}>
          <Text style={styles.metricValue}>{result.totalParts}</Text>
          <Text style={styles.metricLabel}>Total Parts</Text>
        </View>
      </View>

      {/* ACTION BUTTONS */}
      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => router.back()}
        >
          <Text style={styles.btnText}>Retry Training</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => router.replace("/home")}
        >
          <Text style={styles.btnText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0B1F3A",
    padding: 20,
    justifyContent: "space-between",
  },

  header: {
    alignItems: "center",
    marginTop: 40,
  },

  title: {
    fontSize: 24,
    color: "white",
    fontWeight: "600",
  },

  grade: {
    fontSize: 20,
    marginTop: 8,
    fontWeight: "700",
  },

  card: {
    backgroundColor: "#1E3A5F",
    borderRadius: 16,
    padding: 25,
    alignItems: "center",
    marginVertical: 20,
  },

  label: {
    color: "#AFCBFF",
    fontSize: 16,
  },

  score: {
    fontSize: 48,
    color: "white",
    fontWeight: "bold",
    marginTop: 10,
  },

  metricsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  metricBox: {
    backgroundColor: "#132C4E",
    flex: 1,
    marginHorizontal: 5,
    padding: 15,
    borderRadius: 12,
    alignItems: "center",
  },

  metricValue: {
    fontSize: 22,
    color: "white",
    fontWeight: "600",
  },

  metricLabel: {
    color: "#AFCBFF",
    marginTop: 5,
    fontSize: 12,
  },

  actions: {
    marginBottom: 30,
  },

  primaryBtn: {
    backgroundColor: "#4CAF50",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 10,
  },

  secondaryBtn: {
    backgroundColor: "#1E3A5F",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
  },

  btnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
});