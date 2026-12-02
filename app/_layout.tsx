import { Stack } from "expo-router";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { StatusBar } from "expo-status-bar";
import { HabitosProvider } from "../src/contexts/HabitosContext";

export default function Layout() {
  return (
    <SafeAreaProvider>
      <HabitosProvider>
        <StatusBar style="auto" />
        <Stack screenOptions={{ headerShown: false }} />
      </HabitosProvider>
    </SafeAreaProvider>
  );
}
