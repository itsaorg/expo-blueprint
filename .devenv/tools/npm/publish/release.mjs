#!/usr/bin/env node

/** ==============================================================
 * 🚀 npm release
 * ---------------------------------------------------------------
 * Local/CI release helper: hands off to `npm:publish:worker`
 * (publish-if-missing). The init CLI in `cli/` needs no build.
 * Does not bump versions — use changesets for that.
 *
 * HOW TO RUN:
 *   npm run npm:release
 *   node .devenv/tools/npm/publish/release.mjs
 *
 * ---------------------------------------------------------------
 * Copyright 2025-2026 © Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `npm:release` — runs `npm:publish:worker`.
 *
 * @module npm-release
 *
 * @example
 * // Publish-if-missing:
 * //   npm run npm:release
 */

import {
  boxBanner,
  boxDone,
  logError,
  logGo,
  readPackageIdentity,
  runNpmScript,
} from "../../../lib/tool-lib.mjs";

const { name, version } = readPackageIdentity();
boxBanner(`▶️  npm:release — ${name}@${version}`);

logGo("npm:publish:worker");
const code = runNpmScript("npm:publish:worker");
if (code !== 0) {
  logError("npm:release failed at npm:publish:worker");
  process.exitCode = code;
  process.exit(code);
}

boxDone("npm:release");
process.exitCode = 0;
