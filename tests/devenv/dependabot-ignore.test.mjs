// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";
import {
  isIgnored,
  needsUpdate,
  readIgnoreRules,
  updateLevel,
} from "../../.devenv/tools/npm/deps/lib/dependabot-ignore.mjs";

const require = createRequire(import.meta.url);
const rules = readIgnoreRules(
  readFileSync(new URL("../../.github/dependabot.yml", import.meta.url), "utf8"),
);

describe("dependabot.yml", () => {
  const { dependencies, devDependencies } = require("../../package.json");
  const pinned = Object.keys(require("expo/bundledNativeModules.json"));
  const used = Object.keys({ ...dependencies, ...devDependencies });
  const names = used.filter((name) => pinned.includes(name));

  it("finds packages that Expo pins", () => {
    expect(names).toContain("react-native");
  });

  it.each([...names, "@react-native/jest-preset", "@types/react"])("leaves %s alone", (name) => {
    expect(isIgnored(rules, name, "major")).toBe(true);
    expect(isIgnored(rules, name, "minor")).toBe(true);
    expect(isIgnored(rules, name, "patch")).toBe(true);
  });

  it("still updates the tools", () => {
    expect(isIgnored(rules, "eslint", "major")).toBe(false);
    expect(isIgnored(rules, "expo", "patch")).toBe(false);
  });
});

describe("readIgnoreRules", () => {
  it("reads inline lists, block lists and rules without update-types", () => {
    const read = readIgnoreRules(
      [
        "ignore:",
        '  - dependency-name: "one"',
        '    update-types: ["version-update:semver-major"]',
        "  - dependency-name: two # note",
        "    update-types:",
        '      - "version-update:semver-minor"',
        '      - "version-update:semver-patch"',
        '  - dependency-name: "@scope/*"',
      ].join("\n"),
    );
    expect(read.map(({ name, levels }) => [name, [...levels]])).toEqual([
      ["one", ["major"]],
      ["two", ["minor", "patch"]],
      ["@scope/*", ["major", "minor", "patch"]],
    ]);
  });
});

describe("needsUpdate", () => {
  const some = readIgnoreRules(
    [
      "  - dependency-name: typescript",
      '    update-types: ["version-update:semver-major"]',
      '  - dependency-name: "expo-*"',
    ].join("\n"),
  );

  it("counts only updates that are not ignored", () => {
    const major = { current: "6.0.3", wanted: "6.0.3", latest: "7.1.2" };
    expect(needsUpdate(some, "typescript", major)).toBe(false);
    expect(needsUpdate(some, "typescript", { ...major, wanted: "6.0.4" })).toBe(true);
    expect(needsUpdate(some, "expo-font", major)).toBe(false);
    expect(needsUpdate(some, "exposed", major)).toBe(true);
  });

  it("counts a package that is not installed", () => {
    expect(needsUpdate(some, "expo-font", { wanted: "1.0.0", latest: "1.0.0" })).toBe(true);
  });
});

describe("updateLevel", () => {
  it("names the first number that changes", () => {
    expect(updateLevel("1.2.3", "2.0.0")).toBe("major");
    expect(updateLevel("0.88.2", "0.89.1")).toBe("minor");
    expect(updateLevel("19.3.0", "19.3.1")).toBe("patch");
    expect(updateLevel("1.0.0", "1.0.0")).toBeNull();
  });
});
