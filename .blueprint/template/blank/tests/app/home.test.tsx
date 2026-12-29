// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { expect, it } from "@jest/globals";
import { render, screen } from "@testing-library/react-native";

import HomeScreen from "@/app/index";

it("shows where to start", async () => {
  await render(<HomeScreen />);
  expect(screen.getByText("Edit src/app/index.tsx to start your app.")).toBeOnTheScreen();
});
