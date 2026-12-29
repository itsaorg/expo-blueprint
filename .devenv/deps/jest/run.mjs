#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Runs the component tests in `tests/app/` once, with the `jest-expo` preset.
 *
 * HOW TO RUN:
 *   npm run jest:run
 *   npm run jest:run -- home
 *
 * @module jest-run
 */

import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

process.exitCode = runTool({
  label: "jest:run",
  bin: "jest",
  args: ["--config", "configs/jest.config.js"].concat(forwardedArgs()),
});
