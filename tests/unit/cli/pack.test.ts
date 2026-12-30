// Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
// SPDX-License-Identifier: Apache-2.0

import { execSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expect, it } from "vitest";

const root = fileURLToPath(new URL("../../..", import.meta.url));

// `vk npm:pack:smoke` finds missing files. This also finds app files that do not belong in the package.
it("puts only the init CLI in the npm package", { timeout: 60_000 }, () => {
  const output = execSync("npm pack --dry-run --json --ignore-scripts", {
    cwd: root,
    encoding: "utf8",
  });
  const packs = Object.values(JSON.parse(output) as Record<string, { files: { path: string }[] }>);
  const files = packs.flatMap((pack) => pack.files.map((file) => file.path));
  expect(files).toContain("cli/main.js");
  expect(files.filter((file) => !file.startsWith("cli/")).sort()).toEqual([
    "CHANGELOG.md",
    "LICENSE",
    "NOTICE",
    "README.md",
    "package.json",
  ]);
});
