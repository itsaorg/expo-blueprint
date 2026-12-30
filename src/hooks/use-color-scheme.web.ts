// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { useSyncExternalStore } from "react";
import { Appearance } from "react-native";

function subscribe(onChange: () => void) {
  const subscription = Appearance.addChangeListener(onChange);
  return () => {
    subscription.remove();
  };
}

/**
 * The browser's color scheme. The server cannot know it, so the first render
 * is always light and matches the HTML the server sent.
 */
export function useColorScheme() {
  return useSyncExternalStore(
    subscribe,
    () => Appearance.getColorScheme(),
    () => "light" as const,
  );
}
