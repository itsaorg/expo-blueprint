// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { afterEach, expect, it, jest } from "@jest/globals";
import { render, screen } from "@testing-library/react-native";
import * as ReactNative from "react-native";

import { ThemedText } from "@/components/themed-text";
import { Colors } from "@/constants/theme";

afterEach(() => {
  jest.restoreAllMocks();
});

it.each(["light", "dark"] as const)("uses the %s colors", async (scheme) => {
  jest.spyOn(ReactNative, "useColorScheme").mockReturnValue(scheme);
  await render(<ThemedText>Hello</ThemedText>);
  expect(screen.getByText("Hello")).toHaveStyle({ color: Colors[scheme].text });
});
