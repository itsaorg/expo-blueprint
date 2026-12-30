// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

/**
 * Builds a new app for an Android emulator or an iOS simulator, installs it,
 * and runs the template's Maestro flow in `../flows/`. The build is a release
 * build with the JavaScript inside, so no dev server is needed.
 *
 * @module blueprint-device
 */

import { Buffer } from "node:buffer";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { logInfo, repoRoot } from "../../../lib/tool-lib.mjs";

/** @typedef {"android" | "ios"} Platform */
/** @typedef {(command: string, args: string[], cwd: string) => void} Exec */

export const PLATFORMS = ["android", "ios"];

const MAESTRO = {
  version: "2.14.0",
  sha256: "8ec4d45b57d8fe1cabac5063fba93fe8badd1b0768a01918be2c192b28b96500",
};

const APK = "android/app/build/outputs/apk/release/app-release.apk";
const IOS_BUILD = "ios/build";
const IOS_PRODUCTS = `${IOS_BUILD}/Build/Products/Release-iphonesimulator`;

/**
 * Finds the one entry with an ending in a folder.
 *
 * @param {string} folder - The folder.
 * @param {string} ending - For example `.app`.
 * @returns {string} The entry's name.
 * @throws {Error} When there is none.
 */
function findOne(folder, ending) {
  const name = existsSync(folder) && readdirSync(folder).find((entry) => entry.endsWith(ending));
  if (!name) {
    throw new Error(`no ${ending} in ${folder}`);
  }
  return name;
}

/**
 * Installs the app's packages, generates the native project and builds it.
 *
 * @param {Platform} platform - The platform.
 * @param {string} app - The app's folder.
 * @param {Exec} exec - Runs a command and throws when it fails.
 * @returns {void}
 */
export function buildApp(platform, app, exec) {
  exec("npm", ["clean-install"], app);
  if (platform === "android") {
    exec("npm", ["run", "expo:prebuild", "--", "--platform", "android", "--no-install"], app);
    // The emulator needs one processor type only.
    const args = [":app:assembleRelease", "-PreactNativeArchitectures=x86_64", "--no-daemon"];
    exec("./gradlew", args, path.join(app, "android"));
    return;
  }
  exec("npm", ["run", "expo:prebuild", "--", "--platform", "ios"], app);
  const workspace = findOne(path.join(app, "ios"), ".xcworkspace");
  exec(
    "xcodebuild",
    [
      ...["-workspace", `ios/${workspace}`, "-scheme", path.parse(workspace).name],
      ...["-configuration", "Release", "-sdk", "iphonesimulator"],
      ...["-destination", "generic/platform=iOS Simulator", "-derivedDataPath", IOS_BUILD],
      ...["-quiet", "ARCHS=arm64", "ONLY_ACTIVE_ARCH=NO", "CODE_SIGNING_ALLOWED=NO", "build"],
    ],
    app,
  );
}

/**
 * Picks an iPhone from the newest iOS that `simctl` lists.
 *
 * @param {Record<string, { name: string, udid: string }[]>} devices - `devices` from `simctl list --json`.
 * @returns {{ name: string, udid: string }} The simulator.
 * @throws {Error} When there is no iPhone.
 */
export function pickSimulator(devices) {
  const newest = Object.keys(devices)
    .filter((runtime) => /\.iOS-\d/.test(runtime))
    .sort((a, b) => b.localeCompare(a, "en", { numeric: true }));
  for (const runtime of newest) {
    const phone = devices[runtime].find((device) => device.name.startsWith("iPhone"));
    if (phone) {
      return phone;
    }
  }
  throw new Error("no iPhone simulator is installed");
}

/**
 * Downloads Maestro once and checks it against its published SHA-256.
 *
 * @param {Exec} exec - Runs a command and throws when it fails.
 * @returns {Promise<string>} The path of the `maestro` command.
 */
async function installMaestro(exec) {
  const folder = path.join(tmpdir(), `maestro-${MAESTRO.version}`);
  const command = path.join(folder, "maestro", "bin", "maestro");
  if (existsSync(command)) {
    return command;
  }
  const url = `https://github.com/mobile-dev-inc/Maestro/releases/download/cli-${MAESTRO.version}/maestro.zip`;
  logInfo(url);
  const response = await globalThis.fetch(url);
  if (!response.ok) {
    throw new Error(`Maestro download failed: HTTP ${response.status}`);
  }
  const zip = Buffer.from(await response.arrayBuffer());
  const sha256 = createHash("sha256").update(zip).digest("hex");
  if (sha256 !== MAESTRO.sha256) {
    throw new Error(`Maestro has SHA-256 ${sha256}, expected ${MAESTRO.sha256}`);
  }
  mkdirSync(folder, { recursive: true });
  writeFileSync(path.join(folder, "maestro.zip"), zip);
  exec("unzip", ["-q", "-o", "maestro.zip"], folder);
  return command;
}

/**
 * Installs the built app on the running emulator, or on a simulator that it
 * boots, and runs the template's flow. Screenshots go to `screenshots`.
 *
 * @param {Platform} platform - The platform.
 * @param {string} template - The template's name.
 * @param {string} app - The app's folder.
 * @param {string} screenshots - Where the flow writes.
 * @param {Exec} exec - Runs a command and throws when it fails.
 * @returns {Promise<void>}
 */
export async function openApp(platform, template, app, screenshots, exec) {
  const maestro = await installMaestro(exec);
  mkdirSync(screenshots, { recursive: true });
  /** @type {string[]} */
  let device = [];
  if (platform === "android") {
    // A slow emulator shows "System UI isn't responding" over the app. A crash of
    // the app itself still fails the flow, because its texts are then missing.
    exec("adb", ["shell", "settings", "put", "global", "hide_error_dialogs", "1"], app);
    exec("adb", ["install", "-r", APK], app);
  } else {
    const list = execFileSync("xcrun", ["simctl", "list", "devices", "available", "--json"]);
    const phone = pickSimulator(JSON.parse(list.toString()).devices);
    logInfo(`${phone.name} (${phone.udid})`);
    exec("xcrun", ["simctl", "bootstatus", phone.udid, "-b"], app);
    const products = path.join(app, IOS_PRODUCTS);
    const bundle = path.join(products, findOne(products, ".app"));
    exec("xcrun", ["simctl", "install", phone.udid, bundle], app);
    device = ["--device", phone.udid];
  }
  const flow = path.join(repoRoot, ".devenv/tools/blueprint/flows", `${template}.yaml`);
  const debug = ["--debug-output", path.join(screenshots, "debug"), "--flatten-debug-output"];
  exec(maestro, [...device, "test", ...debug, flow], screenshots);
}
