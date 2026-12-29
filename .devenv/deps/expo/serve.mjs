#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Serves the web build in `dist/` on http://localhost:8081.
 *
 * HOW TO RUN:
 *   npm run build -- --platform web && npm run expo:serve
 *
 * @module expo-serve
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "expo:serve",
  bin: "expo",
  args: ["serve"].concat(forwardedArgs()),
});
