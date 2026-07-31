import React, { useContext, useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { Picker } from "@react-native-picker/picker";

import { FRONT_KITS } from "@/src/constants/kits/front";
import { useKitting } from "../hooks/useKitting";
import { PartItem } from "../components/PartItem";
import { KitRow } from "../components/KitRow";
import { useRouter } from "expo-router";
import { TrainingContext } from "../contexts/TrainingContext";

export default function KittingScreen() {
  const router = useRouter();
  const vcList = Object.keys(FRONT_KITS);

  const [selectedVC, setSelectedVC] = useState(vcList[0]);

  const kit = FRONT_KITS[selectedVC];

  const { picked, pickPart, isComplete, errors, getFinalScore } =
    useKitting(kit);

  const { saveResultDirect, startTimer, stopTimer } =
    useContext(TrainingContext);

  useEffect(() => {
    startTimer();
  }, []);

  useEffect(() => {
    if (isComplete()) {
      const timeTaken = stopTimer();
      const result = getFinalScore();

      const finalData = {
        ...result,
        timeTaken,
      };
      saveResultDirect(finalData);
      router.push({
        pathname: "/result",
        params: {
          data: JSON.stringify(finalData),
        },
      });
    }
  }, [picked]);

  return (
    <View key={selectedVC} style={styles.container}>
      {/* LEFT */}
      <View style={styles.left}>
        <Text style={styles.title}>Select VC</Text>

        <View style={styles.dropdown}>
          <Picker
            selectedValue={selectedVC}
            onValueChange={(value) => setSelectedVC(value)}
            dropdownIconColor="white"
            style={{ color: "white" }}
          >
            {vcList.map((vc) => (
              <Picker.Item key={vc} label={vc} value={vc} />
            ))}
          </Picker>
        </View>

        <Text style={styles.title}>VC: {kit.vc}</Text>

        {kit.parts.map((p: any) => (
          <KitRow key={p.id} part={p} picked={picked[p.id] || 0} />
        ))}
      </View>

      {/* RIGHT */}
      <View style={styles.right}>
        <Text style={styles.title}>Pick Parts</Text>

        {kit.parts.map((p: any) => (
          <PartItem key={p.id} part={p} onPick={pickPart} />
        ))}

        <Text style={styles.error}>Errors: {errors}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: "row",
    backgroundColor: "#0B1F3A",
  },

  left: { flex: 0.6, padding: 15 },
  right: { flex: 0.4, padding: 15 },

  title: {
    color: "white",
    fontSize: 18,
    marginBottom: 10,
  },

  dropdown: {
    backgroundColor: "#1E3A5F",
    borderRadius: 8,
    marginBottom: 15,
  },

  error: {
    color: "red",
    marginTop: 20,
  },
});
