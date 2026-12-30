#!/usr/bin/env node

/** ==============================================================
 * 🏷️ Changeset version
 * ---------------------------------------------------------------
 * Applies pending Changesets: bumps package versions and updates
 * changelogs, then puts the new version in `package-lock.json`,
 * which Changesets leaves alone. Allowed only on `release/*` or `hotfix/*` branches —
 * never on `develop` or `main`. Requires a clean working tree.
 *
 * HOW TO RUN:
 *   npm run changeset:version
 *   node .devenv/deps/changeset/version.mjs
 *
 * ---------------------------------------------------------------
 * Copyright 2025-2026 © Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `changeset:version` — apply Changesets version bumps.
 *
 * @module changeset-version
 *
 * @example
 * // On release/1.2.0 only:
 * //   npm run changeset:version
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  boxBanner,
  boxDone,
  forwardedArgs,
  logError,
  logInfo,
  logOk,
  readPackageIdentity,
  repoRoot,
  runTool,
} from "../../lib/tool-lib.mjs";
import { branchMatchesType } from "../../tools/git-flow/utils/gates/branchMatchesType.mjs";
import { headBranch } from "../../tools/git-flow/utils/gates/headBranch.mjs";
import { isWorkingTreeClean } from "../../tools/git-flow/utils/gates/isWorkingTreeClean.mjs";

/**
 * Current git branch, or empty string.
 *
 * @returns {string} Branch name.
 *
 * @example
 * currentBranchName(); // "release/1.2.0"
 */
export function currentBranchName() {
  return headBranch();
}

/**
 * Whether version bumps are allowed on this branch.
 *
 * @param {string} branch - Current branch name.
 * @returns {boolean} True for `release/*` or `hotfix/*`.
 *
 * @example
 * isVersionBranch("release/1.0.0"); // true
 * isVersionBranch("develop");       // false
 */
export function isVersionBranch(branch) {
  return branchMatchesType(branch, "release") || branchMatchesType(branch, "hotfix");
}

/**
 * Puts a version in the two root fields of `package-lock.json` text.
 *
 * @param {string} text - Lockfile text.
 * @param {string} version - Version from `package.json`.
 * @returns {string} The new text.
 *
 * @example
 * withLockVersion('{"version":"0.1.0","packages":{"":{"version":"0.1.0"}}}', "0.1.1");
 */
export function withLockVersion(text, version) {
  const lock = JSON.parse(text);
  lock.version = version;
  if (lock.packages?.[""]) lock.packages[""].version = version;
  return `${JSON.stringify(lock, null, 2)}\n`;
}

/**
 * Runs `changeset version` when the branch and clean-tree gates pass.
 *
 * @param {string[]} [args] - Extra args for `changeset version`.
 * @returns {number} Process exit code (`0` = success).
 *
 * @example
 * process.exitCode = versionChangeset([]);
 */
export function versionChangeset(args = []) {
  const branch = currentBranchName();
  if (!isVersionBranch(branch)) {
    logError(`changeset:version refused on branch "${branch || "(detached)"}".`);
    logInfo("Run only on release/<x.y.z> or hotfix/<x.y.z>, then PR into main.");
    logInfo("Do not run on develop or main.");
    return 1;
  }

  if (!isWorkingTreeClean()) {
    logError("changeset:version requires a clean working tree. Commit or stash first.");
    return 1;
  }

  const cliArgs = ["version"].concat(args);
  const code = runTool({
    label: "changeset:version",
    bin: "changeset",
    args: cliArgs,
  });
  const lockFile = path.join(repoRoot, "package-lock.json");
  if (code === 0 && existsSync(lockFile)) {
    const { version } = readPackageIdentity();
    writeFileSync(lockFile, withLockVersion(readFileSync(lockFile, "utf8"), version));
    logOk(`package-lock.json is at ${version}`);
  }
  return code;
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  boxBanner("🏷️ changeset version");
  const code = versionChangeset(forwardedArgs());
  if (code === 0) {
    boxDone("changeset version");
  }
  process.exitCode = code;
}
