import React from "react";
import { View, Text, StyleSheet } from "react-native";

export const KitRow = ({ part, picked }: any) => {
  const isDone = picked === part.qty;

  return (
    <View style={styles.row}>
      <Text style={styles.name}>{part.name}</Text>

      <Text style={[styles.qty, isDone && { color: "#00FF88" }]}>
        {picked} / {part.qty}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 12,
    backgroundColor: "#13263F",
    marginVertical: 5,
    borderRadius: 6,
  },
  name: { color: "white", fontSize: 13 },
  qty: { color: "#FFD700" },
});