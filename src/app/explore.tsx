// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { ScrollView, StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { Collapsible } from "@/components/collapsible";
import { ExternalLink } from "@/components/external-link";
import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { BottomTabInset, MaxContentWidth, Spacing } from "@/constants/theme";

/** The second tab: short notes on how the app is put together. */
export default function ExploreScreen() {
  return (
    <ThemedView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <SafeAreaView style={styles.content}>
          <ThemedText type="subtitle">Explore</ThemedText>
          <Collapsible title="File-based routing">
            <ThemedText type="small">
              Each file in src/app is a screen. src/app/_layout.tsx sets up the tabs.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/router/introduction/">
              Read about Expo Router
            </ExternalLink>
          </Collapsible>
          <Collapsible title="Light and dark themes">
            <ThemedText type="small">
              Colors live in src/constants/theme.ts. useTheme() returns the set for the current
              color scheme.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
              Read about color themes
            </ExternalLink>
          </Collapsible>
          <Collapsible title="Builds and stores">
            <ThemedText type="small">
              eas.json has development, preview and production build profiles.
            </ThemedText>
            <ExternalLink href="https://docs.expo.dev/build/introduction/">
              Read about EAS Build
            </ExternalLink>
          </Collapsible>
        </SafeAreaView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { flexDirection: "row", justifyContent: "center" },
  content: {
    flex: 1,
    gap: Spacing.four,
    maxWidth: MaxContentWidth,
    paddingHorizontal: Spacing.four,
    paddingTop: Spacing.six,
    paddingBottom: BottomTabInset + Spacing.four,
  },
});
