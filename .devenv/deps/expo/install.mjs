#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Adds packages at the versions this Expo SDK supports, or checks them with `--check`.
 *
 * HOW TO RUN:
 *   npm run expo:install -- expo-camera
 *   npm run expo:install -- --check
 *
 * @module expo-install
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "expo:install",
  bin: "expo",
  args: ["install"].concat(forwardedArgs()),
});
