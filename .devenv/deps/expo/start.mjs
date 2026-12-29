#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Starts the Expo dev server for iOS, Android and web.
 *
 * HOW TO RUN:
 *   npm run expo:start
 *   npm run expo:start -- --web
 *
 * @module expo-start
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "expo:start",
  bin: "expo",
  args: ["start"].concat(forwardedArgs()),
});
