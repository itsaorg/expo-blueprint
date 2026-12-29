// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { StyleSheet, Text, type TextProps } from "react-native";

import { Fonts, type ThemeColor } from "@/constants/theme";
import { useTheme } from "@/hooks/use-theme";

interface ThemedTextProps extends TextProps {
  type?: keyof typeof styles;
  themeColor?: ThemeColor;
}

/** Text in the theme's color and one of the app's text styles. */
export function ThemedText({ style, type = "default", themeColor, ...rest }: ThemedTextProps) {
  const theme = useTheme();
  const color = theme[themeColor ?? (type === "link" ? "link" : "text")];
  return <Text style={[{ color }, styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  default: { fontSize: 16, lineHeight: 24 },
  small: { fontSize: 14, lineHeight: 20 },
  title: { fontSize: 48, lineHeight: 52, fontWeight: 600 },
  subtitle: { fontSize: 32, lineHeight: 44, fontWeight: 600 },
  link: { fontSize: 14, lineHeight: 30 },
  code: { fontSize: 12, fontFamily: Fonts.mono },
});
