import { TrainingProvider } from "@/src/contexts/TrainingContext";
import { Slot, Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <TrainingProvider>
                <Slot />
      </TrainingProvider>
    </GestureHandlerRootView>
  );
}
