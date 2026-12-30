#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Creates a new app with this repo's own init CLI in a temporary folder, then
 * runs `npm run setup` there, as a user would: install, then the full check.
 * The CLI does not copy this script into new apps.
 *
 * HOW TO RUN:
 *   npm run blueprint:verify                  (every template)
 *   npm run blueprint:verify -- blank
 *   npm run blueprint:verify -- tabs --keep   (leaves the app on disk)
 *
 * @module blueprint-verify
 */

import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import {
  boxBanner,
  boxDone,
  forwardedArgs,
  logError,
  logGo,
  logInfo,
  logOk,
  repoRoot,
} from "../../lib/tool-lib.mjs";

const args = forwardedArgs();
const keep = args.includes("--keep");
const wanted = args.filter((arg) => !arg.startsWith("--"));
const { blueprint } = JSON.parse(readFileSync(path.join(repoRoot, "package.json"), "utf8"));
/** @type {string[]} */
const templates = blueprint.options.find((option) => option.name === "template").choices;

/**
 * Runs a program and shows its output.
 *
 * @param {string} command - The program.
 * @param {string[]} commandArgs - Its arguments.
 * @param {string} cwd - Working folder.
 * @returns {void}
 * @throws {Error} When it does not exit with 0.
 */
function exec(command, commandArgs, cwd) {
  logGo(`${command} ${commandArgs.join(" ")}`);
  const result = spawnSync(command, commandArgs, {
    cwd,
    stdio: "inherit",
    shell: process.platform === "win32" && command === "npm",
    // A name for the first commit, for machines without a git identity.
    env: {
      ...process.env,
      GIT_AUTHOR_NAME: "Blueprint Verify",
      GIT_AUTHOR_EMAIL: "verify@example.com",
      GIT_COMMITTER_NAME: "Blueprint Verify",
      GIT_COMMITTER_EMAIL: "verify@example.com",
    },
  });
  if (result.status !== 0) {
    throw new Error(`${command} ${commandArgs.join(" ")} failed`);
  }
}

boxBanner("🧬 blueprint verify");
for (const template of wanted.length > 0 ? wanted : templates) {
  const folder = mkdtempSync(path.join(tmpdir(), `expo-blueprint-${template}-`));
  const app = path.join(folder, "field-notes");
  logInfo(`${template}: ${app}`);
  try {
    exec(
      process.execPath,
      [
        path.join(repoRoot, "cli", "main.js"),
        "init",
        app,
        "--yes",
        "--no-install",
        "--source",
        repoRoot,
        "--template",
        template,
        "--name",
        "@acme/field-notes",
        "--repo",
        "acme/field-notes",
      ],
      folder,
    );
    exec("npm", ["run", "setup"], app);
    logOk(`${template}: a new app installs and passes its check`);
  } catch (error) {
    logError(`${template}: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  } finally {
    if (!keep) {
      rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
    }
  }
}
if (!process.exitCode) {
  boxDone("blueprint verify");
}
