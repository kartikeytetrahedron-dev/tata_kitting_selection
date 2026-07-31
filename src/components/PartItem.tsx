import React from "react";
import { Text, TouchableOpacity, StyleSheet } from "react-native";

export const PartItem = ({ part, onPick }: any) => {
  return (
    <TouchableOpacity style={styles.card} onPress={() => onPick(part.id)}>
      <Text style={styles.name}>{part.name}</Text>
      <Text style={styles.id}>{part.id}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 180,
    padding: 12,
    backgroundColor: "#1E2A38",
    borderRadius: 8,
    margin: 10,
  },
  name: { color: "white", fontSize: 14 },
  id: { color: "#888", fontSize: 10 },
});