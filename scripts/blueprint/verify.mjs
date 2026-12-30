#!/usr/bin/env node
// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Creates a new app with this repo's own init CLI in a temporary folder, then
 * runs `npm run setup` there, as a user would: install, then the full check.
 * With `--device` it builds the native app instead, opens it on an Android
 * emulator or an iOS simulator, and uses its screens. That needs macOS or
 * Linux, the platform's build tools, and for Android a running emulator.
 * The CLI does not copy this script into new apps.
 *
 * HOW TO RUN:
 *   node scripts/blueprint/verify.mjs                  (every template)
 *   node scripts/blueprint/verify.mjs blank
 *   node scripts/blueprint/verify.mjs tabs --keep   (leaves the app on disk)
 *   node scripts/blueprint/verify.mjs tabs --device=android
 *   node scripts/blueprint/verify.mjs tabs --device=ios
 *   node scripts/blueprint/verify.mjs tabs --device=android --step=build   (then --step=open)
 *
 * @module blueprint-verify
 */

import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, realpathSync, rmSync } from "node:fs";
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
} from "../lib/tool-lib.mjs";
import { buildApp, openApp, PLATFORMS } from "./lib/device.mjs";

const args = forwardedArgs();
const keep = args.includes("--keep");
/** @param {string} name - A flag's name. @returns {string | undefined} The value in `--name=value`. */
const flag = (name) => args.find((arg) => arg.startsWith(`--${name}=`))?.split("=")[1];
const device = flag("device");
const step = flag("step");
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
      MAESTRO_CLI_NO_ANALYTICS: "1",
    },
  });
  if (result.status !== 0) {
    throw new Error(`${command} ${commandArgs.join(" ")} failed`);
  }
}

/**
 * Creates an app with the init CLI.
 *
 * @param {string} template - The template's name.
 * @param {string} app - The new folder.
 * @returns {void}
 */
function createApp(template, app) {
  exec(
    process.execPath,
    [
      ...[path.join(repoRoot, "cli", "main.js"), "init", app, "--yes", "--no-install"],
      ...["--source", repoRoot, "--template", template],
      ...["--name", "@acme/field-notes", "--repo", "acme/field-notes"],
    ],
    repoRoot,
  );
}

/**
 * Installs a new app and runs its full check.
 *
 * @param {string} template - The template's name.
 * @returns {void}
 */
function checkApp(template) {
  const folder = mkdtempSync(path.join(tmpdir(), `expo-blueprint-${template}-`));
  const app = path.join(folder, "field-notes");
  logInfo(`${template}: ${app}`);
  try {
    createApp(template, app);
    exec("npm", ["run", "setup"], app);
    logOk(`${template}: a new app installs and passes its check`);
  } finally {
    if (!keep) {
      rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
    }
  }
}

/**
 * Builds a new app and opens it on a device. The folder keeps its name and
 * stays after `--step=build`, so that `--step=open` can run apart.
 *
 * @param {string} template - The template's name.
 * @returns {Promise<void>}
 */
async function openOnDevice(template) {
  if (!PLATFORMS.includes(device) || ![undefined, "build", "open"].includes(step)) {
    throw new Error("use --device=android or --device=ios, and --step=build or --step=open");
  }
  if (process.platform === "win32") {
    throw new Error("--device needs macOS or Linux");
  }
  // Metro does not find files behind the link that macOS uses for its temporary folder.
  const folder = path.join(realpathSync(tmpdir()), `expo-blueprint-${device}-${template}`);
  const app = path.join(folder, "field-notes");
  logInfo(`${template}: ${app}`);
  if (step !== "open") {
    rmSync(folder, { recursive: true, force: true });
    createApp(template, app);
    buildApp(device, app, exec);
    logOk(`${template}: a new app builds for ${device}`);
  }
  if (step !== "build") {
    const screenshots = path.join(repoRoot, "dist", "devices", `${device}-${template}`);
    await openApp(device, template, app, screenshots, exec);
    logOk(`${template}: a new app opens on ${device}; screenshots in ${screenshots}`);
    if (!keep) {
      rmSync(folder, { recursive: true, force: true, maxRetries: 5, retryDelay: 500 });
    }
  }
}

boxBanner("🧬 blueprint verify");
for (const template of wanted.length > 0 ? wanted : templates) {
  try {
    if (device === undefined) {
      checkApp(template);
    } else {
      await openOnDevice(template);
    }
  } catch (error) {
    logError(`${template}: ${error instanceof Error ? error.message : String(error)}`);
    process.exitCode = 1;
  }
}
if (!process.exitCode) {
  boxDone("blueprint verify");
}
