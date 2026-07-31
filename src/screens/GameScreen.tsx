import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  LayoutChangeEvent,
} from "react-native";
import { useRouter } from "expo-router";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

const { width, height } = Dimensions.get("window");

const PARTS = [
  { id: "P1", image: require("../../assets/images/parts/axle.png") },
  { id: "P2", image: require("../../assets/images/parts/bolt.png") },
  { id: "P3", image: require("../../assets/images/parts/motor.png") },
  { id: "P4", image: require("../../assets/images/parts/panel.png") },
  { id: "P5", image: require("../../assets/images/parts/bracket.png") },
  { id: "P6", image: require("../../assets/images/parts/wheel.png") },
  { id: "P7", image: require("../../assets/images/parts/pipe.png") },
  { id: "P8", image: require("../../assets/images/parts/controller.png") },
];

const REQUIRED_PARTS = ["P1", "P3", "P6", "P8"];

const SLOT_POSITIONS: any = {
  P1: { top: "65%", left: "25%" },
  P3: { top: "45%", left: "45%" },
  P6: { top: "75%", left: "65%" },
  P8: { top: "25%", left: "35%" },
};

export default function PlayScreen() {
  const router = useRouter();

  const [equippedParts, setEquippedParts] = useState<string[]>([]);
  const [attempts, setAttempts] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [startTime] = useState(Date.now());

  const dropZoneLayout = useRef<any>(null);

  useEffect(() => {
    if (correct === 4) {
      const end = Date.now();
      const duration = Math.floor((end - startTime) / 1000);
      const accuracy = (correct / attempts) * 100;
      const timeScore = Math.max(0, 120 - duration);
      const finalScore =
        correct * 25 + accuracy * 0.5 + timeScore * 0.5;

      setTimeout(() => {
        router.replace({
          pathname: "/(game)/result",
          params: {
            time: duration,
            accuracy: accuracy.toFixed(2),
            attempts,
            score: finalScore.toFixed(2),
          },
        });
      }, 800);
    }
  }, [correct]);

  const handleChassisLayout = (e: LayoutChangeEvent) => {
    dropZoneLayout.current = e.nativeEvent.layout;
  };

  const onDrop = (partId: string, x: number, y: number) => {
    if (!dropZoneLayout.current) return;

    const dz = dropZoneLayout.current;

    const isInside =
      x > dz.x &&
      x < dz.x + dz.width &&
      y > dz.y &&
      y < dz.y + dz.height;

    if (!isInside) return;

    setAttempts((prev) => prev + 1);

    if (REQUIRED_PARTS.includes(partId) && !equippedParts.includes(partId)) {
      setEquippedParts((prev) => [...prev, partId]);
      setCorrect((prev) => prev + 1);
    }
  };

  const renderPart = (part: any) => {
    const translateX = useSharedValue(0);
    const translateY = useSharedValue(0);
    const scale = useSharedValue(1);

    const gesture = Gesture.Pan()
      .onUpdate((e) => {
        translateX.value = e.translationX;
        translateY.value = e.translationY;
      })
      .onEnd((e) => {
        runOnJS(onDrop)(part.id, e.absoluteX, e.absoluteY);

        if (!REQUIRED_PARTS.includes(part.id)) {
          scale.value = withSequence(
            withTiming(0.9),
            withTiming(1.1),
            withTiming(1)
          );
        }

        translateX.value = withSpring(0);
        translateY.value = withSpring(0);
      });

    const style = useAnimatedStyle(() => ({
      transform: [
        { translateX: translateX.value },
        { translateY: translateY.value },
        { scale: scale.value },
      ],
      opacity: equippedParts.includes(part.id) ? 0.3 : 1,
    }));

    return (
      <GestureDetector key={part.id} gesture={gesture}>
        <Animated.View style={[styles.partCard, style]}>
          <Image source={part.image} style={styles.partImage} />
        </Animated.View>
      </GestureDetector>
    );
  };

  return (
    <View style={styles.container}>
      {/* LEFT - CHASSIS */}
      <View style={styles.left}>
        <View style={styles.chassisWrapper} onLayout={handleChassisLayout}>
          <Image
            source={require("../../assets/images/chassis/chassis.png")}
            style={styles.chassisImage}
            resizeMode="contain"
          />

          {equippedParts.map((id) => {
            const part = PARTS.find((p) => p.id === id);
            return (
              <Image
                key={id}
                source={part?.image}
                style={[
                  styles.equippedPart,
                  {
                    top: SLOT_POSITIONS[id].top,
                    left: SLOT_POSITIONS[id].left,
                  },
                ]}
              />
            );
          })}
        </View>
      </View>

      {/* RIGHT - PART POOL */}
      <View style={styles.right}>
        <View style={styles.pool}>
          {PARTS.map(renderPart)}
        </View>

        <View style={styles.statsBar}>
          <Text style={styles.statsText}>Equipped: {correct}/4</Text>
          <Text style={styles.statsText}>Attempts: {attempts}</Text>
        </View>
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
  left: {
    flex: 0.6,
    justifyContent: "center",
    alignItems: "center",
  },
  right: {
    flex: 0.4,
    justifyContent: "center",
    alignItems: "center",
  },
  chassisWrapper: {
    width: "90%",
    height: "80%",
    position: "relative",
  },
  chassisImage: {
    width: "100%",
    height: "100%",
  },
  equippedPart: {
    position: "absolute",
    width: 100,
    height: 100,
  },
  pool: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 20,
  },
  partCard: {
    width: 110,
    height: 110,
    justifyContent: "center",
    alignItems: "center",
    margin: 15,
  },
  partImage: {
    width: 90,
    height: 90,
    resizeMode: "contain",
  },
  statsBar: {
    marginTop: 30,
  },
  statsText: {
    color: "white",
    fontSize: 18,
    marginVertical: 5,
  },
});