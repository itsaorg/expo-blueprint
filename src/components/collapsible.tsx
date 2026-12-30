// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { SymbolView } from "expo-symbols";
import { type PropsWithChildren, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import Animated, { FadeIn } from "react-native-reanimated";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Spacing } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

/** A heading that shows or hides its content. */
export function Collapsible({ children, title }: PropsWithChildren<{ title: string }>) {
  const [open, setOpen] = useState(false);
  const theme = useTheme();
  return (
    <ThemedView>
      <Pressable
        accessibilityRole="button"
        // Without this, iOS also reads the arrow's name: "Forward, …".
        accessibilityLabel={title}
        aria-expanded={open}
        style={styles.heading}
        onPress={() => {
          setOpen((value) => !value);
        }}
      >
        <SymbolView
          name={{ ios: "chevron.right", android: "chevron_right", web: "chevron_right" }}
          size={14}
          tintColor={theme.text}
          style={{ transform: [{ rotate: open ? "90deg" : "0deg" }] }}
        />
        <ThemedText>{title}</ThemedText>
      </Pressable>
      {open && (
        <Animated.View entering={FadeIn.duration(200)}>
          <ThemedView type="backgroundElement" style={styles.content}>
            {children}
          </ThemedView>
        </Animated.View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  heading: { flexDirection: "row", alignItems: "center", gap: Spacing.two },
  content: {
    gap: Spacing.two,
    marginTop: Spacing.two,
    padding: Spacing.three,
    borderRadius: Spacing.three,
  },
});
