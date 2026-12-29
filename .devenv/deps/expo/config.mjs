#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Prints the final app config: `app.json` plus the identity from `package.json`.
 *
 * HOW TO RUN:
 *   npm run expo:config
 *
 * @module expo-config
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "expo:config",
  bin: "expo",
  args: ["config"].concat(forwardedArgs()),
});
