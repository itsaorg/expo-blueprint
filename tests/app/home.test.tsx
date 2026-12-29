// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react-native";

import HomeScreen from "@/app/index";

it("shows the welcome text and the first steps", async () => {
  await render(<HomeScreen />);
  expect(screen.getByText("Welcome")).toBeOnTheScreen();
  expect(screen.getByText("src/app/index.tsx")).toBeOnTheScreen();
  expect(screen.getByText("npm run check")).toBeOnTheScreen();
});
