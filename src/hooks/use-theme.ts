// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { Colors } from "@/constants/theme";
import { useColorScheme } from "@/hooks/use-color-scheme";

/** The colors for the current color scheme. */
export function useTheme() {
  return Colors[useColorScheme() === "dark" ? "dark" : "light"];
}
