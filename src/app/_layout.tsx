// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import { StatusBar } from "expo-status-bar";

import { AppTabs } from "@/components/app-tabs";
import { useColorScheme } from "@/hooks/use-color-scheme";

/** The root layout: the theme and the tab bar around every screen. */
export default function RootLayout() {
  const scheme = useColorScheme();
  return (
    <ThemeProvider value={scheme === "dark" ? DarkTheme : DefaultTheme}>
      <AppTabs />
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}
