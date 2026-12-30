// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { expect, it } from "@jest/globals";
import { fireEvent, render, screen } from "@testing-library/react-native";

import ExploreScreen from "@/app/explore";

it("opens and closes a section", async () => {
  await render(<ExploreScreen />);
  const heading = screen.getByRole("button", { name: "File-based routing" });
  expect(screen.queryByText("Read about Expo Router")).toBeNull();

  await fireEvent.press(heading);
  expect(screen.getByText("Read about Expo Router")).toBeOnTheScreen();

  await fireEvent.press(heading);
  expect(screen.queryByText("Read about Expo Router")).toBeNull();
});
