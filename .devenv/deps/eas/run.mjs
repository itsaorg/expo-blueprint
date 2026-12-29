#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Runs EAS CLI, for cloud builds, store submissions and updates. Sign in first with `login`.
 *
 * HOW TO RUN:
 *   npm run eas -- login
 *   npm run eas -- build --profile preview --platform android
 *   npm run eas -- submit --platform ios
 *
 * @module eas-run
 */

import { boxBanner, boxDone, forwardedArgs, logError, logGo, run } from "../../lib/tool-lib.mjs";

const command = ["npx --yes eas-cli@28", ...forwardedArgs().map((arg) => JSON.stringify(arg))].join(
  " ",
);
boxBanner("eas");
logGo(command);
try {
  run(command);
  boxDone("eas");
} catch {
  logError("eas failed");
  process.exitCode = 1;
}
