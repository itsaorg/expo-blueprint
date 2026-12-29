// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/** The app's colors, fonts and spacing. */

import "@/global.css";

import { Platform } from "react-native";

export const Colors = {
  light: {
    text: "#000000",
    textSecondary: "#60646C",
    link: "#0B68CB",
    background: "#FFFFFF",
    backgroundElement: "#F0F0F3",
    backgroundSelected: "#E0E1E6",
  },
  dark: {
    text: "#FFFFFF",
    textSecondary: "#B0B4BA",
    link: "#6CB2FF",
    background: "#000000",
    backgroundElement: "#212225",
    backgroundSelected: "#2E3135",
  },
} as const;

export type ThemeColor = keyof typeof Colors.light;

export const Fonts = {
  mono: Platform.select({
    ios: "ui-monospace",
    web: "var(--font-mono)",
    default: "monospace",
  }),
} as const;

export const Spacing = {
  half: 2,
  one: 4,
  two: 8,
  three: 16,
  four: 24,
  five: 32,
  six: 64,
} as const;

/** Room for the native tab bar, which floats over the screen. */
export const BottomTabInset = Platform.select({ ios: 50, android: 80, default: 0 });

export const MaxContentWidth = 800;
