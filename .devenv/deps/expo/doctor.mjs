#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Checks the project for known Expo problems with Expo Doctor. Needs the network.
 *
 * HOW TO RUN:
 *   npm run expo:doctor
 *
 * @module expo-doctor
 */

import { boxBanner, boxDone, forwardedArgs, logError, logGo, run } from "../../lib/tool-lib.mjs";

const command = [
  "npx --yes expo-doctor@latest",
  ...forwardedArgs().map((arg) => JSON.stringify(arg)),
].join(" ");
boxBanner("expo:doctor");
logGo(command);
try {
  run(command);
  boxDone("expo:doctor");
} catch {
  logError("expo:doctor failed");
  process.exitCode = 1;
}
