// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { TabList, Tabs, TabSlot, TabTrigger, type TabTriggerSlotProps } from "expo-router/ui";
import type { ComponentProps } from "react";
import { Pressable, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

/** The tab bar on the web. iOS and Android use `app-tabs.tsx`. */
export function AppTabs() {
  const theme = useTheme();
  return (
    <Tabs>
      <TabSlot style={styles.slot} />
      <TabList style={[styles.list, { backgroundColor: theme.backgroundElement }]}>
        <TabTrigger name="home" href="/" asChild>
          <TabButton>Home</TabButton>
        </TabTrigger>
        <TabTrigger name="explore" href="/explore" asChild>
          <TabButton>Explore</TabButton>
        </TabTrigger>
      </TabList>
    </Tabs>
  );
}

type TabButtonProps = Omit<TabTriggerSlotProps, "ref"> &
  Pick<ComponentProps<typeof Pressable>, "ref">;

function TabButton({ children, isFocused = false, ...props }: TabButtonProps) {
  const theme = useTheme();
  return (
    <Pressable
      {...props}
      style={[styles.button, isFocused && { backgroundColor: theme.backgroundSelected }]}
    >
      <ThemedText type="small" themeColor={isFocused ? "text" : "textSecondary"}>
        {children}
      </ThemedText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  slot: { height: "100%" },
  list: {
    position: "absolute",
    top: Spacing.three,
    alignSelf: "center",
    justifyContent: "center",
    gap: Spacing.two,
    padding: Spacing.two,
    borderRadius: Spacing.five,
  },
  button: {
    paddingVertical: Spacing.one,
    paddingHorizontal: Spacing.three,
    borderRadius: Spacing.four,
  },
});
