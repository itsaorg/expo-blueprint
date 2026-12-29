#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Generates the native `ios/` and `android/` folders. Git ignores both.
 *
 * HOW TO RUN:
 *   npm run expo:prebuild
 *   npm run expo:prebuild -- --platform android --no-install
 *
 * @module expo-prebuild
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "expo:prebuild",
  bin: "expo",
  args: ["prebuild"].concat(forwardedArgs()),
});
