// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { HintRow } from "@/components/hint-row";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

/** The home screen. Start here. */
export default function HomeScreen() {
  return (
    <ThemedView style={styles.container}>
      <SafeAreaView style={styles.content}>
        <ThemedText type="title">Welcome</ThemedText>
        <ThemedText themeColor="textSecondary">Your app runs on iOS, Android and web.</ThemedText>
        <ThemedView type="backgroundElement" style={styles.steps}>
          <HintRow title="Edit this screen" hint="src/app/index.tsx" />
          <HintRow title="Add a screen" hint="src/app/" />
          <HintRow title="Check your work" hint="npm run check" />
        </ThemedView>
      </SafeAreaView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, flexDirection: "row", justifyContent: "center" },
  content: {
    flex: 1,
    justifyContent: "center",
    gap: Spacing.three,
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingBottom: BottomTabInset + Spacing.three,
  },
  steps: { gap: Spacing.three, padding: Spacing.four, borderRadius: Spacing.four },
});
