#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Reruns the component tests in `tests/app/` when a file changes.
 *
 * HOW TO RUN:
 *   npm run jest:watch
 *
 * @module jest-watch
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "jest:watch",
  bin: "jest",
  args: ["--config", "configs/jest.config.js", "--watchAll"].concat(forwardedArgs()),
});
