#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Bundles the app into `dist/`: every platform by default, or the ones you name.
 *
 * HOW TO RUN:
 *   npm run expo:export
 *   npm run expo:export -- --platform web
 *
 * @module expo-export
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "expo:export",
  bin: "expo",
  args: ["export", "--output-dir", "dist"].concat(forwardedArgs()),
});
